# frozen_string_literal: true

# LaTeX-style markup for gallery pages written in Markdown (_models/<slug>/<slug>.md with layout: gallery-page).
# Each page has its own folder, _models/<slug>/, which also holds its figures.
#
#   $x$  \(x\)  $$x$$  \[x\]  \begin{equation}...\end{equation} (also align, gather, multline)
#   \begin{side}{Label} ... \end{side}           margin note, lined up with the block above it
#   \begin{figure}{id} \caption{..} \request{..} \end{figure}
#                                                body from _models/<slug>/<id>.html, else the Markdown
#                                                left in the block, else a "pending" box (drafts only)
#   \begin{table}{id} \caption{..} | md table | \end{table}
#   \begin{figure}{id} without \caption          unnumbered block (widgets, a lab's controls and plots)
#   \begin{table}{id} \caption{..} | md table | \end{table}   (a bare Markdown table also works; add {: .sym} under it for a class)
#   \begin{result} ... \end{result}              key result in a box
#   \begin{problem} ... \end{problem}            problem statement between rules
#   \next{...}                                   italic lead-in to the next section
#   \begin{lab}{aria label} ... \end{lab}         full-width grey band (interactive lab); \begin{lab}[wide]{..} for the wide column
#   \begin{wide} ... \end{wide}                   switch to the wide column inside a band
#   {: .note}  {: .why}  under a paragraph         give it a class (kramdown attribute list)
#   <!-- ... -->                                 a draft or note to yourself: dropped, never published
#
# Per page, in _models/<slug>/:  <id>.html for each figure, _style.html (CSS, put in <head>), _script.html
# (put at the end of <body>; for scripts that draw several figures).
#   \ref{id}                                     number of a figure or table, linked (write Figure~\ref{id});
#                                                equation labels are left to MathJax (\eqref, \ref)
#
#
# Math and the blocks are cut out before kramdown runs, so kramdown never sees a backslash or an
# underscore inside math, and put back after it has converted the rest.

require "cgi"

module GalleryMarkup
  BLOCKS = %w[side figure table result problem].freeze
  MATH_ENVS = /equation\*?|align\*?|gather\*?|multline\*?|eqnarray\*?/.freeze

  module_function

  def applies?(doc)
    doc.respond_to?(:collection) && doc.collection && doc.collection.label == "models" &&
      doc.data["layout"] == "gallery-page"
  end

  # ---------------------------------------------------------------- small helpers

  # Read a {balanced group} starting at s[i]. Returns [inside, index after the closing brace] or nil.
  def group(s, i)
    return nil unless s[i] == "{"

    depth = 0
    j = i
    while j < s.length
      c = s[j]
      if c == "\\"
        j += 2
        next
      end
      depth += 1 if c == "{"
      if c == "}"
        depth -= 1
        return [s[(i + 1)...j], j + 1] if depth.zero?
      end
      j += 1
    end
    nil
  end

  # Cut \name{...} out of text. Returns [inside or nil, text without it].
  def take_command(text, name)
    i = text.index("\\#{name}{")
    return [nil, text] unless i

    g = group(text, i + name.length + 1)
    return [nil, text] unless g

    [g[0].strip, text[0...i] + text[g[1]..]]
  end

  def esc(s)
    CGI.escapeHTML(s)
  end

  class Stash
    def initialize(prefix)
      @prefix = prefix
      @items = []
    end

    def put(value)
      @items << value
      "GP#{@prefix}#{@items.size - 1}X"
    end

    # keep_p: leave a token that is a paragraph of its own inside its <p> (display math in side notes)
    def restore(html, keep_p: false)
      return html if @items.empty?

      html = html.gsub(%r{<p>\s*GP#{@prefix}(\d+)X\s*</p>}) { @items[Regexp.last_match(1).to_i] } unless keep_p
      html.gsub(/GP#{@prefix}(\d+)X/) { @items[Regexp.last_match(1).to_i] }
    end
  end

  # ---------------------------------------------------------------- code and math

  # Code is set aside first, so that "<!--" inside code is kept. HTML comments are then dropped:
  # they are drafts and notes in the source, and never reach the published page.
  def protect_code(md, code)
    md = md.gsub(/^([ \t]*)(```|~~~)[^\n]*\n.*?^[ \t]*\2[ \t]*$/m) { |m| code.put(m) }
    md = md.gsub(/(`+)(?:(?!\1)[^\n])+?\1/) { |m| code.put(m) }
    md.gsub(/<!--.*?-->/m, "")
  end

  def restore_code(md, code)
    code.restore(md)
  end

  # Replace math with tokens. Display math becomes its own block so it is never folded into a paragraph.
  def protect_math(md, math)
    block = ->(html) { "\n\n#{math.put(html)}\n\n" }
    md = md.gsub(/\$\$(.+?)\$\$/m) { block.call("\\[#{esc(Regexp.last_match(1).strip)}\\]") }
    md = md.gsub(/\\\[(.+?)\\\]/m) { block.call("\\[#{esc(Regexp.last_match(1).strip)}\\]") }
    md = md.gsub(/\\begin\{(#{MATH_ENVS})\}.*?\\end\{\1\}/m) { |m| block.call(esc(m)) }
    md = md.gsub(/\\\((.+?)\\\)/m) { math.put("\\(#{esc(Regexp.last_match(1))}\\)") }
    md.gsub(/(?<!\\)\$([^$\n]+?)(?<!\\)\$/) { math.put("\\(#{esc(Regexp.last_match(1))}\\)") }
  end

  # Markdown with math -> HTML, for the inside of blocks, captions and labels.
  def render(site, md, inline: false, keep_p: false)
    code = Stash.new("C")
    math = Stash.new("M")
    md = protect_code(md.to_s, code)
    md = protect_math(md, math)
    md = restore_code(md, code)
    html = site.find_converter_instance(Jekyll::Converters::Markdown).convert(md).strip
    html = html.sub(%r{\A<p>(.*)</p>\z}m, '\1') if inline
    math.restore(html, keep_p: keep_p)
  end

  # ---------------------------------------------------------------- blocks

  # Find \begin{env}...\end{env} blocks at the start of a line, in order.
  def each_block(md)
    out = +""
    pos = 0
    re = /^[ \t]*\\begin\{(#{BLOCKS.join("|")})\}/
    while (m = re.match(md, pos))
      env = m[1]
      after = m.end(0)
      arg = nil
      if (g = group(md, after))
        arg = g[0].strip
        after = g[1]
      end
      close = md.index(/^[ \t]*\\end\{#{env}\}[ \t]*$/, after)
      unless close
        Jekyll.logger.warn("gallery-page:", "\\begin{#{env}} without \\end{#{env}}")
        break
      end
      body = md[after...close]
      close_end = md.index("\n", close) || md.length
      out << md[pos...m.begin(0)] << yield(env, arg, body)
      pos = close_end
    end
    out << md[pos..].to_s
  end

  def numbers(md)
    nums = {}
    count = { "figure" => 0, "table" => 0 }
    md.scan(/^[ \t]*\\begin\{(figure|table)\}\{([^}]*)\}(.*?)^[ \t]*\\end\{\1\}/m) do |env, id, body|
      next unless body.include?("\\caption{")

      count[env] += 1
      nums[id.strip] = [env == "figure" ? "Figure" : "Table", count[env], env == "figure" ? "fig" : "tab"]
    end
    nums
  end

  def figure_html(site, doc, id, body, num)
    caption, body = take_command(body, "caption")
    request, body = take_command(body, "request")
    file = File.join(figure_dir(doc), "#{id}.html")
    inner =
      if File.file?(file)
        File.read(file)
      elsif !body.strip.empty?
        render(site, body)
      elsif Jekyll.env == "production"
        Jekyll.logger.warn("gallery-page:", "#{doc.relative_path}: figure '#{id}' has no _models/#{doc.basename_without_ext}/#{id}.html yet; left out")
        return ""
      else
        %(<div class="pending"><b>Figure pending · #{esc(id)}</b><p>#{request ? render(site, request, inline: true) : "Describe it in \\request{...}."}</p></div>)
      end
    return %(<div id="fig-#{esc(id)}">\n#{inner}\n</div>) unless caption

    %(<figure id="fig-#{esc(id)}">\n#{inner}\n<figcaption>Figure #{num}. #{render(site, caption, inline: true)}</figcaption></figure>)
  end

  def block_html(site, doc, env, arg, body, nums)
    case env
    when "side"
      label = arg && !arg.empty? ? %(<b class="k">#{render(site, arg, inline: true)}</b>) : ""
      %(<aside class="side">#{label}#{render(site, body, keep_p: true)}</aside>)
    when "figure"
      id = arg.to_s
      figure_html(site, doc, id, body, nums.dig(id, 1))
    when "table"
      caption, body = take_command(body, "caption")
      return %(<div class="tbl">#{render(site, body)}</div>) unless caption

      cap = %(<figcaption>Table #{nums.dig(arg.to_s, 1)}. #{render(site, caption, inline: true)}</figcaption>)
      %(<figure class="tab" id="tab-#{esc(arg.to_s)}">#{cap}<div class="tbl">#{render(site, body)}</div></figure>)
    when "result"
      %(<div class="box">#{render(site, body)}</div>)
    when "problem"
      %(<div class="prob">#{render(site, body)}</div>)
    end
  end

  # Put each side note before the block above it, so its top lines up with that block.
  # Notes stay where they are when the block above is a heading or there is none.
  def lift_side_notes(md, side_tokens, fixed = /\A(#|GPS\d+X)/)
    blocks = md.split(/\n[ \t]*\n+/)
    out = []
    blocks.each do |b|
      if side_tokens.include?(b.strip)
        k = out.rindex { |x| !side_tokens.include?(x.strip) }
        if k && out[k].lstrip !~ fixed
          out.insert(k, b.strip)
          next
        end
      end
      out << b
    end
    out.join("\n\n")
  end

  # ---------------------------------------------------------------- bands

  # \begin{lab}[wide]{label}, \end{lab}, \begin{wide}, \end{wide} -> structure tokens
  def mark_structure(md, structure)
    md.gsub(/^[ \t]*\\(begin|end)\{(lab|wide)\}(?:\[(\w+)\])?(?:\{([^}\n]*)\})?[ \t]*$/) do
      what, env, opt, label = Regexp.last_match.captures
      "\n\n#{structure.put([what.to_sym, env.to_sym, opt, label])}\n\n"
    end
  end

  # Cut the converted page into bands: <main> first, then a <section> per lab and after it.
  def assemble(html, structure)
    items = structure.instance_variable_get(:@items)
    parts = html.split(%r{(?:<p>\s*)?GPS(\d+)X(?:\s*</p>)?})
    out = +%(<main class="band" style="padding-top:8px">\n <div class="read">\n)
    band = "main"
    waiting = false # after \end{lab}, open the next band only if there is content
    parts.each_with_index do |part, i|
      if i.odd?
        what, env, opt, label = items[part.to_i]
        case [what, env]
        when %i[begin lab]
          out << (waiting ? "" : " </div>\n</#{band}>\n")
          out << %(<section class="band lab"#{label ? %( aria-label="#{esc(label)}") : ""}>\n <div class="#{opt == "wide" ? "wide" : "read"}">\n)
          band = "section"
          waiting = false
        when %i[end lab]
          out << " </div>\n</section>\n"
          waiting = true
        when %i[begin wide]
          out << " </div>\n <div class=\"wide\">\n"
        when %i[end wide]
          out << " </div>\n <div class=\"read\">\n"
        end
      else
        next if part.strip.empty? && waiting

        if waiting
          out << %(<section class="band">\n <div class="read">\n)
          band = "section"
          waiting = false
        end
        out << part
      end
    end
    out << " </div>\n</#{band}>\n" unless waiting
    out
  end

  # ---------------------------------------------------------------- hooks

  # The page's folder: _models/<slug>/ (also for a page file left directly in _models/)
  def figure_dir(doc)
    File.join(doc.collection.directory, doc.basename_without_ext)
  end

  def pre_render(doc)
    site = doc.site
    code = Stash.new("C")
    math = Stash.new("M")
    blocks = Stash.new("B")
    structure = Stash.new("S")
    side_tokens = []

    dir = figure_dir(doc)
    { "page_style" => "_style.html", "page_script" => "_script.html" }.each do |key, name|
      f = File.join(dir, name)
      doc.data[key] = File.file?(f) ? File.read(f) : nil
    end

    md = protect_code(doc.content, code)
    md = mark_structure(md, structure)
    nums = numbers(md)
    # \ref gives the number only, as in LaTeX: write "Figure~\ref{id}" or "Table \ref{id}"
    md = md.gsub(/~(?=\\(?:eq)?ref\{)/, "&nbsp;")
    md = md.gsub(/\\ref\{([^}]*)\}/) do |m|
      n = nums[Regexp.last_match(1).strip]
      n ? %(<a href="##{n[2]}-#{esc(Regexp.last_match(1).strip)}">#{n[1]}</a>) : m
    end
    md = each_block(md) do |env, arg, body|
      tok = blocks.put(block_html(site, doc, env, arg, restore_code(body, code), nums))
      side_tokens << tok if env == "side"
      "\n\n#{tok}\n\n"
    end
    out = +""
    pos = 0
    while (i = md.index(/^[ \t]*\\next\{/, pos))
      start = md.index("{", i)
      g = group(md, start)
      break unless g

      out << md[pos...i] << "\n\n" << blocks.put(%(<p class="next">#{render(site, restore_code(g[0], code), inline: true)}</p>)) << "\n\n"
      pos = g[1]
    end
    md = out << md[pos..].to_s
    md = protect_math(md, math)
    md = lift_side_notes(md, side_tokens)
    doc.content = restore_code(md, code)
    doc.instance_variable_set(:@gallery_markup, [blocks, math, structure])
  end

  def post_convert(doc)
    blocks, math, structure = doc.instance_variable_get(:@gallery_markup)
    return unless blocks

    # bare Markdown tables get the scrolling .tbl wrapper
    html = doc.content.gsub(%r{(<div class="tbl">\s*)?(<table\b.*?</table>)}m) do
      Regexp.last_match(1) ? Regexp.last_match(0) : %(<div class="tbl">#{Regexp.last_match(2)}</div>)
    end
    html = math.restore(blocks.restore(html))
    doc.content = assemble(html, structure)
  end
end

Jekyll::Hooks.register :documents, :pre_render do |doc, _payload|
  next unless GalleryMarkup.applies?(doc)

  doc.data["render_with_liquid"] = false
  GalleryMarkup.pre_render(doc)
end

Jekyll::Hooks.register :documents, :post_convert do |doc|
  next unless GalleryMarkup.applies?(doc)

  GalleryMarkup.post_convert(doc)
end

# The figure files in _models/<slug>/ are pieces of their page, not pages: never publish them on their own.
Jekyll::Hooks.register :site, :post_read do |site|
  models = site.collections["models"]
  next unless models

  pieces = models.files.select { |f| f.extname == ".html" }
  models.files.reject! { |f| pieces.include?(f) }
  site.static_files.reject! { |f| pieces.include?(f) }
end
