#!/usr/bin/env python3
"""Generate Abdullah Metlo's general portfolio CV.

Requires ReportLab. The output is a text-selectable, ATS-friendly PDF with
hyperlinked contact labels and no degree grade.
"""

from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import cm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# Arial default (Abdullah, 25 Dec 2026). Liberation Sans is the metric-compatible
# Arial substitute installed on this VM, registered under the Arial name.
pdfmetrics.registerFont(TTFont("Arial", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"))
pdfmetrics.registerFont(TTFont("Arial-Bold", "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf"))
pdfmetrics.registerFontFamily("Arial", normal="Arial", bold="Arial-Bold", italic="Arial", boldItalic="Arial-Bold")
from reportlab.platypus import (
    HRFlowable,
    KeepTogether,
    Paragraph,
    SimpleDocTemplate,
    Spacer,
    Table,
    TableStyle,
)

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public" / "cv" / "Abdullah_Metlo_CV.pdf"
BLUE = colors.HexColor("#000000")
DARK = colors.HexColor("#000000")
GREY = colors.HexColor("#000000")


def style(name, **kwargs):
    defaults = {
        "fontName": "Arial",
        "fontSize": 10.5,
        "leading": 14,
        "textColor": DARK,
        "alignment": TA_LEFT,
        "spaceAfter": 0,
    }
    defaults.update(kwargs)
    return ParagraphStyle(name, **defaults)


NAME = style("Name", fontName="Arial-Bold", fontSize=22, leading=25, alignment=TA_CENTER)
ROLE = style(
    "Role",
    fontName="Arial-Bold",
    fontSize=11.5,
    leading=15,
    textColor=BLUE,
    alignment=TA_CENTER,
    spaceBefore=2,
)
CONTACT = style("Contact", fontSize=9.8, leading=13, alignment=TA_CENTER, spaceBefore=3)
HEADING = style(
    "Heading",
    fontName="Arial-Bold",
    fontSize=12,
    leading=15,
    textColor=BLUE,
    spaceBefore=11,
    spaceAfter=4,
    keepWithNext=True,
)
BODY = style("Body", alignment=TA_LEFT, spaceAfter=4)
SKILLS = style("Skills", leading=14.5, spaceAfter=3)
JOB = style(
    "Job",
    fontName="Arial-Bold",
    fontSize=10.8,
    leading=14,
    spaceBefore=7,
    spaceAfter=2,
    keepWithNext=True,
)
JOB_CELL = style(
    "JobCell",
    fontName="Arial-Bold",
    fontSize=10.8,
    leading=14,
    keepWithNext=True,
)
DATE = style(
    "Date",
    fontSize=9.8,
    leading=13,
    textColor=GREY,
    alignment=TA_RIGHT,
    keepWithNext=True,
)
DATE_SUB = style(
    "DateSub",
    fontSize=9.8,
    leading=13,
    textColor=GREY,
    spaceAfter=3,
    keepWithNext=True,
)
BULLET = style(
    "Bullet",
    leftIndent=13,
    firstLineIndent=0,
    bulletIndent=4,
    bulletFontName="Arial",
    spaceAfter=3,
)
SMALL = style("Small", fontSize=10, leading=13.5, textColor=GREY, spaceAfter=3)


def heading(text):
    return [
        Paragraph(text.upper(), HEADING),
        HRFlowable(width="100%", thickness=0.7, color=BLUE, spaceAfter=5),
    ]


def titled_row(left_html, dates=None):
    """Title on the left, dates flush right on the same baseline row."""
    if dates:
        table = Table(
            [[Paragraph(left_html, JOB_CELL), Paragraph(dates, DATE)]],
            colWidths=[14.4 * cm, 4.6 * cm],
        )
    else:
        table = Table([[Paragraph(left_html, JOB_CELL)]], colWidths=[19 * cm])
    table.setStyle(
        TableStyle(
            [
                ("LEFTPADDING", (0, 0), (-1, -1), 0),
                ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                ("FONTNAME", (0, 0), (-1, -1), "Arial"),
                ("TOPPADDING", (0, 0), (-1, -1), 0),
                ("BOTTOMPADDING", (0, 0), (-1, -1), 0),
                ("VALIGN", (0, 0), (-1, -1), "TOP"),
            ]
        )
    )
    table.spaceBefore = 7
    table.spaceAfter = 2
    table.keepWithNext = True
    return table


def job(title, organisation, location, dates, bullets):
    items = [
        titled_row(f"{title} | {organisation} | {location}", dates),
    ]
    items.extend(Paragraph(text, BULLET, bulletText="•") for text in bullets)
    return KeepTogether(items)


def project(title, bullets, dates=None):
    items = [titled_row(title, dates)]
    items.extend(Paragraph(text, BULLET, bulletText="•") for text in bullets)
    return KeepTogether(items)


story = [
    Paragraph("Abdullah Metlo", NAME),
    Paragraph("Data, Operations &amp; Systems Analyst", ROLE),
    Paragraph(
        "London, UK | "
        '<link href="mailto:abdullahmetlo@gmail.com" color="#000000"><u>abdullahmetlo@gmail.com</u></link> | '
        '<link href="https://linkedin.com/in/abdullahmetlo" color="#000000"><u>linkedin.com/in/abdullahmetlo</u></link> | '
        '<link href="https://github.com/abdullahmetlo" color="#000000"><u>github.com/abdullahmetlo</u></link> | '
        '<link href="https://abdullahmetlo.com" color="#000000"><u>abdullahmetlo.com</u></link>',
        CONTACT,
    ),
    Paragraph("Nationality: British", CONTACT),
]

story += heading("Profile")
story.append(
    Paragraph(
        "Computer Science graduate from Swansea University with commercial experience across "
        "data analysis, business operations and systems. Works in a small team supporting "
        "30,000 active SKUs and 20,000 weekly orders across major marketplaces and a direct "
        "storefront, producing weekly dashboards used by 15 colleagues and automating a "
        "manual report from 4 hours to 30 minutes. Brings very strong SQL, Python and "
        "Excel, strong Power BI, and full UK right to work with immediate availability.",
        BODY,
    )
)

story += heading("Core Skills")
story.extend(
    [
        Paragraph(
            "<b>Operations and process:</b> operational reporting, KPI tracking, workflow "
            "coordination, stock and catalogue controls, supplier and stakeholder "
            "coordination, escalations, quality assurance checks, process improvement",
            SKILLS,
        ),
        Paragraph(
            "<b>Data and reporting:</b> SQL, Python and Excel (very strong; pivot tables, "
            "XLOOKUP, Power Query, DAX), Power BI (strong), Tableau, dbt and BigQuery "
            "(working knowledge), PostgreSQL, data quality checks, dashboard reporting",
            SKILLS,
        ),
        Paragraph(
            "<b>Systems and delivery:</b> HubSpot, Notion, Figma, Miro, MySQL, TypeScript, "
            "AWS and Git/GitHub (strong to very strong); Next.js, React, Node.js, Django, "
            "Laravel, REST APIs, Supabase, Cloudflare, Docker, Agile Scrum",
            SKILLS,
        ),
    ]
)

story += heading("Experience")
story.append(
    job(
        "Data &amp; E-Commerce Analyst",
        "SAJAK",
        "London, UK",
        "Jun 2025 - Present",
        [
            "Supports multi-channel operations for 30,000 active SKUs and 20,000 weekly orders across Amazon, eBay, Etsy, Depop, Vinted and a direct storefront.",
            "Produces 5-10 weekly stock and product reports and Power BI and Excel dashboards used by 15 marketing, stock and management colleagues for markdown and reorder decisions.",
            "Reviews pricing on 100-200 products monthly across a 100-150 supplier base, modelling contribution margin on fully loaded cost and forecasting seasonal and everyday demand.",
            "Automated a manual report with SQL and Python, cutting production time from 4 hours to 30 minutes; standardised supplier data, reducing reporting errors by 35% and stockouts by 15%.",
            "Runs HubSpot supplier pipelines and campaign tracking, and triages 20-50 tickets weekly in Notion and Fellow, resolving 95% within 24 hours.",
        ],
    )
)
story.append(
    job(
        "Web &amp; Systems Development Intern",
        "King Fahd Center",
        "Remote, Saudi Arabia",
        "Jan 2024 - May 2025",
        [
            "Built a Montessori and daycare information platform from scratch, covering programme details, admissions guidance and parent enquiry routing for local families.",
            "Added a chatbot and structured contact form that routed enquiries to customer service, supporting a 25% lift in enquiries and registrations.",
            "Agreed requirements with non-technical staff, published through a custom-built CMS, ran keyword research and accessibility testing, and handled support queries weekly to almost every other day for around 200 local visitors.",
        ],
    )
)
story.append(
    job(
        "Software &amp; Systems Intern",
        "CleanSpotGlobal",
        "Remote, San Francisco",
        "Jan 2023 - Aug 2023",
        [
            "Built React and Bootstrap search and filtering connected to Python and Node REST APIs, MongoDB and Google Maps API for London and San Francisco listings.",
            "Cleaned and standardised 400+ listings with BeautifulSoup, built QR purchase verification and before-and-after photo quality checks, and contributed to analytics and monitoring.",
            "Demonstrated the service to local businesses, bringing in roughly 30 partner businesses in a roughly 10-person team, using Git branches, pull requests, code reviews, Docker on AWS and GitHub Actions.",
        ],
    )
)
story.append(
    job(
        "Student Ambassador &amp; Representative",
        "Swansea University",
        "Swansea, UK",
        "Nov 2021 - Jun 2025",
        [
            "Helped plan and run open days for 80-100 visitors, leading groups of 15-30 students by department and briefing students and parents on schedules, lectures and next steps.",
            "Collected student feedback and reported it to senior staff for action, alongside welcoming and supporting visitors throughout the day.",
        ],
    )
)

story.append(
    project(
        "Community and Volunteering",
        [
            "Committee member in a roughly 12-person South Asian Run Club team running monthly events for 30-100 attendees, supporting charity events raising up to £5,000 as a club.",
            "Volunteered with Mind, Sane and Time for Change on a dementia and mental health awareness documentary and public education stand that raised £250.",
            "Coached under-12 football with Forrest United, leading stretching and drills, preparing equipment and acting as linesman during youth matches.",
        ],
    )
)

story += heading("Projects")
story.append(
    project(
        "Eredi Academy",
        [
            "Sole technical builder in a three-person team for an online exam preparation platform covering CompTIA, AWS, PMI PMP, Cisco CCNA and BIM/Revit tracks.",
            "Built the platform with Next.js 16, React 19, Tailwind CSS and Supabase PostgreSQL, designing user roles, permissions and Row-Level Security, managing deployment, hosting and DNS, and building a custom learning management system under Saudi data-protection requirements.",
        ],
    )
)
story.append(
    project(
        "Tutor AI",
        [
            "Final-year adaptive learning system built with Python and Django, using reinforcement learning and a BART transformer to adjust difficulty by learner cognitive load.",
            "Piloted with five real students aged 7-21, showing a 20% improvement in adaptability accuracy and measured before-and-after learning improvement, documented throughout the dissertation.",
        ],
    )
)
story.append(
    project(
        "ELARA",
        [
            "Social media application built with Laravel on Linux, including authentication, profiles, posting, comments, likes and seeded relational test data for core user journeys.",
        ],
    )
)


story += heading("Education")
story.extend(
    [
        titled_row(
            "<b>BSc (Hons) Computer Science</b> | Swansea University",
            "Sep 2021 - Dec 2025",
        ),
        Paragraph(
            "Relevant modules: Introduction to Data Science, Database Systems, Artificial "
            "Intelligence, Software Engineering, Human-Computer Interaction, Web Application "
            "Development, User Experience, Software Testing and Software Security Engineering.",
            BODY,
        ),
        Paragraph("<b>Certifications</b>", JOB),
        Paragraph(
            "AWS Cloud Practitioner Essentials (Amazon Web Services), covering cloud "
            "fundamentals, core infrastructure, security and cloud economics.",
            BULLET,
            bulletText="•",
        ),
        Paragraph(
            "Data Science Essentials with Python (Cisco Networking Academy), covering data "
            "analysis, statistical methods, transformation and exploratory modelling.",
            BULLET,
            bulletText="•",
        ),
        Paragraph(
            "Power BI Intermediate: Data Analysis and Modelling (Santander Open Academy), "
            "covering dashboards, DAX, star schema modelling and business intelligence metrics.",
            BULLET,
            bulletText="•",
        ),
        Paragraph(
            "Career Essentials in Generative AI (Microsoft and LinkedIn), covering large "
            "language models, prompt engineering and responsible AI workflows.",
            BULLET,
            bulletText="•",
        ),
        Paragraph("<b>Languages:</b> English (fluent)", BODY),
        Paragraph(
            "<b>Interests:</b> research analytics, football, coding, running and street photography",
            BODY,
        ),
        Spacer(1, 2),
        Paragraph(
            "Portfolio: "
            '<link href="https://abdullahmetlo.com" color="#000000"><u>abdullahmetlo.com</u></link>',
            SMALL,
        ),
    ]
)


def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    document = SimpleDocTemplate(
        str(OUTPUT),
        initialFontName='Arial',
        initialFontSize=10.5,
        pagesize=A4,
        rightMargin=1 * cm,
        leftMargin=1 * cm,
        topMargin=0.5 * cm,
        bottomMargin=0.5 * cm,
        title="Abdullah Metlo CV",
        author="Abdullah Metlo",
        subject="Data, Operations and Systems Analyst CV",
        keywords="Abdullah Metlo, data analyst, operations analyst, systems analyst, CV",
    )
    document.build(story)
    print(OUTPUT)


if __name__ == "__main__":
    main()
