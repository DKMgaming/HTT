
import re

def parse_document(text):
    sections = []
    current_section = None
    current_subsection = None

    lines = text.split('\n')
    for line in lines:
        line = line.strip()
        if not line:
            continue

        # Check for main sections (e.g., I., II., III.)
        main_section_match = re.match(r'^[IVX]+\.\s*(.*)', line)
        if main_section_match:
            title = main_section_match.group(1).strip()
            current_section = {'title': title, 'subsections': []}
            sections.append(current_section)
            current_subsection = None
            continue

        # Check for subsections (e.g., 1., 1.1, 2., etc.)
        subsection_match = re.match(r'^(\d+(\.\d+)*)\s*(.*)', line)
        if subsection_match:
            if current_section:
                title = subsection_match.group(3).strip()
                current_subsection = {'title': title, 'content': []}
                current_section['subsections'].append(current_subsection)
            continue

        # If it's not a section or subsection header, it's content
        if current_subsection:
            current_subsection['content'].append(line)

    return sections

def generate_html(sections):
    html_content = []
    html_content.append('<!DOCTYPE html>')
    html_content.append('<html lang="vi">')
    html_content.append('<head>')
    html_content.append('    <meta charset="UTF-8">')
    html_content.append('    <meta name="viewport" content="width=device-width, initial-scale=1.0">')
    html_content.append('    <title>Nội dung Cục Tần số Vô tuyến điện</title>')
    html_content.append('    <style>')
    html_content.append('        body { font-family: Arial, sans-serif; line-height: 1.6; margin: 0; padding: 20px; }')
    html_content.append('        nav { width: 250px; float: left; padding-right: 20px; }')
    html_content.append('        nav ul { list-style: none; padding: 0; }')
    html_content.append('        nav ul li a { text-decoration: none; color: #0056b3; display: block; padding: 5px 0; }')
    html_content.append('        main { margin-left: 270px; }')
    html_content.append('        section { margin-bottom: 30px; }')
    html_content.append('        h1, h2, h3 { color: #333; }')
    html_content.append('    </style>')
    html_content.append('</head>')
    html_content.append('<body>')
    html_content.append('    <nav>')
    html_content.append('        <h2>Mục lục</h2>')
    html_content.append('        <ul>')

    for section in sections:
        section_id = section['title'].replace(' ', '_').replace('.', '').lower()
        html_content.append(f'            <li><a href="#{section_id}">{section['title']}</a></li>')
        if section['subsections']:
            html_content.append('            <ul>')
            for subsection in section['subsections']:
                subsection_id = subsection['title'].replace(' ', '_').replace('.', '').lower()
                html_content.append(f'                <li><a href="#{subsection_id}">{subsection['title']}</a></li>')
            html_content.append('            </ul>')
    html_content.append('        </ul>')
    html_content.append('    </nav>')
    html_content.append('    <main>')

    for section in sections:
        section_id = section['title'].replace(' ', '_').replace('.', '').lower()
        html_content.append(f'        <section id="{section_id}">')
        html_content.append(f'            <h1>{section['title']}</h1>')
        for subsection in section['subsections']:
            subsection_id = subsection['title'].replace(' ', '_').replace('.', '').lower()
            html_content.append(f'            <h2 id="{subsection_id}">{subsection['title']}</h2>')
            html_content.append('            <p>')
            html_content.append(' '.join(subsection['content']))
            html_content.append('            </p>')
        html_content.append('        </section>')
    html_content.append('    </main>')
    html_content.append('</body>')
    html_content.append('</html>')

    return '\n'.join(html_content)

if __name__ == '__main__':
    with open('/home/ubuntu/document_content.txt', 'r', encoding='utf-8') as f:
        document_text = f.read()

    parsed_sections = parse_document(document_text)
    html_output = generate_html(parsed_sections)

    with open('/home/ubuntu/index.html', 'w', encoding='utf-8') as f:
        f.write(html_output)


