import os
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image as RLImage, HRFlowable
)
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch

pdf_path = r'c:\Users\hp\Downloads\my_portfolio\public\resume\K_Penchala_Prasad_Resume.pdf'

doc = SimpleDocTemplate(
    pdf_path,
    pagesize=letter,
    leftMargin=36,
    rightMargin=36,
    topMargin=32,
    bottomMargin=32
)

styles = getSampleStyleSheet()

primary_color = colors.HexColor('#0284C7')
dark_neutral = colors.HexColor('#0F172A')
secondary_text = colors.HexColor('#334155')

name_style = ParagraphStyle(
    'Name',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=18,
    leading=22,
    textColor=dark_neutral,
    spaceAfter=2
)

subtitle_style = ParagraphStyle(
    'SubTitle',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=9.5,
    leading=13,
    textColor=primary_color,
    spaceAfter=4
)

contact_style = ParagraphStyle(
    'Contact',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8,
    leading=11.5,
    textColor=secondary_text
)

sec_heading = ParagraphStyle(
    'SecHeading',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=10,
    leading=13,
    textColor=primary_color,
    spaceBefore=6,
    spaceAfter=2.5,
    keepWithNext=True
)

body_bold = ParagraphStyle(
    'BodyBold',
    parent=styles['Normal'],
    fontName='Helvetica-Bold',
    fontSize=8.5,
    leading=11.5,
    textColor=dark_neutral
)

body_text = ParagraphStyle(
    'BodyText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8,
    leading=11,
    textColor=secondary_text
)

bullet_text = ParagraphStyle(
    'BulletText',
    parent=styles['Normal'],
    fontName='Helvetica',
    fontSize=8,
    leading=11,
    textColor=secondary_text,
    leftIndent=8,
    firstLineIndent=-5,
    spaceAfter=1
)

story = []

# Header with Photo
photo_path = r'c:\Users\hp\Downloads\my_portfolio\public\prasad-profile.jpg'
photo_img = None
if os.path.exists(photo_path):
    photo_img = RLImage(photo_path, width=0.95*inch, height=1.18*inch)

header_text = [
    Paragraph('<b>K. PENCHALA PRASAD</b>', name_style),
    Paragraph('<b>B.Tech Computer Science and Engineering Student</b>', subtitle_style),
    Paragraph(
        'Email: <font color="#0284C7">kattiboyinaprasad@gmail.com</font> &nbsp;|&nbsp; '
        'LinkedIn: <font color="#0284C7">linkedin.com/in/kattiboyina-penchala-prasad</font><br/>'
        'GitHub: <font color="#0284C7">github.com/prasad-5872</font> &nbsp;|&nbsp; '
        'College: Madanapalle Institute of Technology and Science (MITS)',
        contact_style
    )
]

if photo_img:
    header_table = Table([[header_text, photo_img]], colWidths=[6.0*inch, 1.1*inch])
    header_table.setStyle(TableStyle([
        ('VALIGN', (0,0), (-1,-1), 'MIDDLE'),
        ('ALIGN', (1,0), (1,0), 'RIGHT'),
        ('BOTTOMPADDING', (0,0), (-1,-1), 0),
        ('TOPPADDING', (0,0), (-1,-1), 0),
        ('LEFTPADDING', (0,0), (-1,-1), 0),
        ('RIGHTPADDING', (0,0), (-1,-1), 0),
    ]))
    story.append(header_table)
else:
    story.extend(header_text)

story.append(HRFlowable(width="100%", thickness=1.5, color=primary_color, spaceAfter=4, spaceBefore=4))

# CAREER OBJECTIVE
story.append(Paragraph('CAREER OBJECTIVE', sec_heading))
story.append(Paragraph(
    'Third-year B.Tech Computer Science student with hands-on experience in Java, Python, and full-stack web development through industry internships and team projects. Seeking a software development internship to apply algorithmic problem-solving skills, learn alongside engineering teams, and grow toward becoming a proficient software engineer.',
    body_text
))

# EDUCATION
story.append(Paragraph('EDUCATION', sec_heading))
edu_data = [
    [
        Paragraph('<b>Bachelor of Technology (B.Tech) - Computer Science and Engineering</b>', body_bold),
        Paragraph('<b>Third Year</b>', ParagraphStyle('R', parent=body_bold, alignment=2))
    ],
    [
        Paragraph('Madanapalle Institute of Technology and Science, Madanapalle', body_text),
        Paragraph('', body_text)
    ],
    [
        Paragraph('<b>Coursework:</b> Data Structures & Algorithms, DBMS, Object-Oriented Programming, C, Java, Python', body_text),
        Paragraph('', body_text)
    ]
]
t_edu = Table(edu_data, colWidths=[5.6*inch, 1.5*inch])
t_edu.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 0.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
]))
story.append(t_edu)

# TECHNICAL SKILLS
story.append(Paragraph('TECHNICAL SKILLS', sec_heading))
skills_data = [
    [Paragraph('<b>Languages:</b>', body_bold), Paragraph('C, Java, Python', body_text)],
    [Paragraph('<b>Web Development:</b>', body_bold), Paragraph('HTML, CSS, Bootstrap, JavaScript', body_text)],
    [Paragraph('<b>Backend & Database:</b>', body_bold), Paragraph('Spring Boot, MySQL', body_text)],
    [Paragraph('<b>Core Concepts:</b>', body_bold), Paragraph('Data Structures & Algorithms (DSA), Object-Oriented Programming (OOP), DBMS', body_text)],
    [Paragraph('<b>Tools & Platforms:</b>', body_bold), Paragraph('Git, GitHub, VS Code', body_text)],
]
t_skills = Table(skills_data, colWidths=[1.5*inch, 5.6*inch])
t_skills.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 0.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
]))
story.append(t_skills)

# PROJECTS
story.append(Paragraph('PROJECTS', sec_heading))
proj_head = [
    [
        Paragraph('<b>Food Delivery Management System</b> &nbsp;|&nbsp; <i>Assistant Team Leader</i>', body_bold),
        Paragraph('<b>Team Project</b>', ParagraphStyle('R', parent=body_bold, alignment=2))
    ]
]
t_phead = Table(proj_head, colWidths=[5.6*inch, 1.5*inch])
t_phead.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 0),
    ('BOTTOMPADDING', (0,0), (-1,-1), 1),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
]))
story.append(t_phead)
story.append(Paragraph('<b>Tech Stack:</b> Spring Boot, MySQL, HTML, CSS, Bootstrap, JavaScript, Git & GitHub', body_text))
story.append(Paragraph('&bull; Built a multi-role platform with 4 distinct user roles (Customer, Restaurant, Delivery Partner, Admin) covering secure login, role-based access, order management, and live order tracking.', bullet_text))
story.append(Paragraph('&bull; Developed the Restaurant Dashboard and Admin Dashboard interfaces.', bullet_text))
story.append(Paragraph('&bull; Handled frontend-backend integration and database connectivity between Spring Boot services and MySQL.', bullet_text))
story.append(Paragraph('&bull; Managed the GitHub repository (branches, version control) and coordinated team tasks to reduce integration errors.', bullet_text))

# INTERNSHIPS
story.append(Paragraph('INTERNSHIPS', sec_heading))

# Careerschool
exp1 = [
    [
        Paragraph('<b>Software Engineering Intern</b> &nbsp;|&nbsp; <i>Career Schools HR Solutions, Chennai</i>', body_bold),
        Paragraph('<b>Jun 2026 - Jul 2026</b>', ParagraphStyle('R', parent=body_bold, alignment=2))
    ]
]
t_exp1 = Table(exp1, colWidths=[5.6*inch, 1.5*inch])
t_exp1.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 1),
    ('BOTTOMPADDING', (0,0), (-1,-1), 1),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
]))
story.append(t_exp1)
story.append(Paragraph('&bull; Completed a 40-day offline internship covering Advanced Python, Data Analytics, and Generative AI.', bullet_text))
story.append(Paragraph('&bull; Gained practical exposure to Python development and data analysis workflows.', bullet_text))
story.append(Paragraph('&bull; Awarded a Certificate of Professional Excellence for the Software Engineer role.', bullet_text))

# CodSoft
exp2 = [
    [
        Paragraph('<b>Java Programming Intern</b> &nbsp;|&nbsp; <i>CodSoft (Virtual Internship)</i>', body_bold),
        Paragraph('<b>Feb 2026 - Mar 2026</b>', ParagraphStyle('R', parent=body_bold, alignment=2))
    ]
]
t_exp2 = Table(exp2, colWidths=[5.6*inch, 1.5*inch])
t_exp2.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 1),
    ('BOTTOMPADDING', (0,0), (-1,-1), 1),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
]))
story.append(t_exp2)
story.append(Paragraph('&bull; Completed a 4-week internship on Core Java and Object-Oriented Programming through modular application tasks.', bullet_text))
story.append(Paragraph('&bull; Received a completion certificate with positive remarks from the team.', bullet_text))

# CERTIFICATIONS
story.append(Paragraph('CERTIFICATIONS', sec_heading))
certs = [
    ('&bull; <b>Advanced Python, Data Analytics and Gen AI</b> - CareerSchool HR Solutions (Jul 2026)', '&bull; <b>Big Data Computing</b> - NPTEL / IIT Kanpur (Elite, 2026)'),
    ('&bull; <b>Understanding Incubation & Entrepreneurship</b> - NPTEL / IIT Bombay (Elite+Gold, 2026)', '&bull; <b>Product Engineering & Design Thinking</b> - NPTEL / IIT Kharagpur (Elite, 2026)'),
    ('&bull; <b>Privacy & Security in Online Social Media</b> - NPTEL / IIIT Hyderabad (Elite, 2026)', '&bull; <b>The Joy of Computing using Python</b> - NPTEL / IIT Madras (2025)'),
    ('&bull; <b>Acquiring Data - Data Competency</b> - FutureSkills Prime / NASSCOM (Gold, Mar 2026)', '&bull; <b>Python (Basic)</b> - HackerRank (Mar 2026)'),
    ('&bull; <b>TCS iON Career Edge - Young Professional</b> - TCS (2025)', '&bull; <b>AI Tools and ChatGPT Professional Workshop</b> - be10x (Feb 2026)'),
]
certs_data = [[Paragraph(c[0], body_text), Paragraph(c[1], body_text)] for c in certs]
t_certs = Table(certs_data, colWidths=[3.6*inch, 3.5*inch])
t_certs.setStyle(TableStyle([
    ('VALIGN', (0,0), (-1,-1), 'TOP'),
    ('TOPPADDING', (0,0), (-1,-1), 0.5),
    ('BOTTOMPADDING', (0,0), (-1,-1), 0.5),
    ('LEFTPADDING', (0,0), (-1,-1), 0),
    ('RIGHTPADDING', (0,0), (-1,-1), 0),
]))
story.append(t_certs)

# ACHIEVEMENTS & ACTIVITIES
story.append(Paragraph('ACHIEVEMENTS AND ACTIVITIES', sec_heading))
story.append(Paragraph('&bull; Participated in the Ideathon at GMOCS National Level Symposium 2.0, MITS (Oct 2026).', bullet_text))
story.append(Paragraph('&bull; Assistant Team Leader for the Food Delivery Management System project.', bullet_text))

doc.build(story)
print("SUCCESS: Resume PDF built cleanly!")
