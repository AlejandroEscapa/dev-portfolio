from pathlib import Path

from reportlab.lib import colors
from reportlab.lib.enums import TA_CENTER, TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, HRFlowable


OUTPUT = "public/cv.pdf"
INK = colors.HexColor("#202533")
MUTED = colors.HexColor("#566173")
ACCENT = colors.HexColor("#5558d9")
FONT_PAIRS = (
    (Path(r"C:\Windows\Fonts\arial.ttf"), Path(r"C:\Windows\Fonts\arialbd.ttf")),
    (Path("/usr/share/fonts/truetype/msttcorefonts/Arial.ttf"), Path("/usr/share/fonts/truetype/msttcorefonts/Arial_Bold.ttf")),
    (Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Regular.ttf"), Path("/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf")),
    (Path("/System/Library/Fonts/Supplemental/Arial.ttf"), Path("/System/Library/Fonts/Supplemental/Arial Bold.ttf")),
)
FONT_PAIR = next(((regular, bold) for regular, bold in FONT_PAIRS if regular.is_file() and bold.is_file()), None)
if FONT_PAIR is None:
    raise FileNotFoundError("Install Arial or Liberation Sans fonts to regenerate the public CV.")
pdfmetrics.registerFont(TTFont("AoeSans", str(FONT_PAIR[0])))
pdfmetrics.registerFont(TTFont("AoeSans-Bold", str(FONT_PAIR[1])))
pdfmetrics.registerFontFamily("AoeSans", normal="AoeSans", bold="AoeSans-Bold", italic="AoeSans", boldItalic="AoeSans-Bold")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(name="Name", parent=styles["Title"], fontName="AoeSans-Bold", fontSize=20, leading=23, textColor=INK, alignment=TA_CENTER, spaceAfter=3))
styles.add(ParagraphStyle(name="Headline", parent=styles["Normal"], fontName="AoeSans", fontSize=10, leading=13, textColor=ACCENT, alignment=TA_CENTER, spaceAfter=5))
styles.add(ParagraphStyle(name="Contact", parent=styles["Normal"], fontName="AoeSans", fontSize=8, leading=11, textColor=MUTED, alignment=TA_CENTER, spaceAfter=9))
styles.add(ParagraphStyle(name="Section", parent=styles["Heading2"], fontName="AoeSans-Bold", fontSize=10, leading=12, textColor=ACCENT, spaceBefore=6, spaceAfter=3, keepWithNext=True))
styles.add(ParagraphStyle(name="Body", parent=styles["BodyText"], fontName="AoeSans", fontSize=8.4, leading=11, textColor=INK, spaceAfter=2))
styles.add(ParagraphStyle(name="Entry", parent=styles["BodyText"], fontName="AoeSans", fontSize=8.7, leading=11, textColor=INK, spaceBefore=2, spaceAfter=2))


def p(text, style="Body"):
    return Paragraph(text, styles[style])


story = [
    p("Alejandro Olivares Escapa", "Name"),
    p("Software Engineer | IA agéntica aplicada | Sistemas e integraciones", "Headline"),
    p('León, España &nbsp;|&nbsp; <link href="mailto:alejandro.oliesc97@gmail.com" color="#566173">alejandro.oliesc97@gmail.com</link> &nbsp;|&nbsp; <link href="https://www.linkedin.com/in/alejandro-olivares-escapa/" color="#566173">LinkedIn</link> &nbsp;|&nbsp; <link href="https://github.com/AlejandroEscapa" color="#566173">GitHub</link>', "Contact"),
    HRFlowable(width="100%", thickness=0.8, color=colors.HexColor("#d9dce7"), spaceAfter=5),
    p("PERFIL", "Section"),
    p("Software Engineer con especialidad en IA agéntica aplicada a sistemas e integraciones. En el trabajo uso Claude y Cursor para construir, mejorar y mapear sistemas, crear skills y conectar herramientas mediante MCP. Mi base profesional incluye PHP/Laravel, SQL Server, APIs y desarrollo mobile. Tres certificaciones de IA respaldan esta práctica."),
    p("EXPERIENCIA", "Section"),
    p("<b>Software Developer | Creators Co.</b> &nbsp;|&nbsp; Jul 2026 - Present", "Entry"),
    p("Trabajo en un sistema de gestión de almacenes con SQL Server y panel web PHP/Laravel; inventario, stock, ubicaciones y pedidos. Integraciones con Slim 3, Android para PDAs industriales, Magento y Odoo. Diseñé e implementé un módulo de auditoría de cambios desplegado en producción y documenté métodos reutilizables de soporte."),
    p("Cifras agregadas del tracker: 210 issues únicos creados o asignados; 138 con cierre formal (65,7%); 44 incidencias con método documentado; 12 historias de producto. El total no equivale a 210 incidencias resueltas.", "Body"),
    p("<b>Frontend Developer | Angular | MAS Ingeniería</b> &nbsp;|&nbsp; Mar 2026 - Jun 2026", "Entry"),
    p("Construí desde cero el frontend modular de un kiosco con Angular 21, TypeScript y SCSS; trabajé con backend y producto en flujos de integración y pagos Stripe."),
    p("<b>Software Developer | Leasba</b> &nbsp;|&nbsp; Mar 2023 - May 2023", "Entry"),
    p("Desarrollo y adaptación de flujos de facturación en Microsoft Dynamics 365 Business Central con AL y SQL."),
    p("PROYECTOS SELECCIONADOS", "Section"),
    p("<b>WMS | Creators Co.</b> - Caso de sistemas en producción: SQL Server, PHP/Laravel, inventario e integraciones. Sin datos operativos ni material de clientes."),
    p("<b>Sync App</b> — Producto mobile personal en desarrollo que explora Health Connect e insights de bienestar asistidos por IA. Código privado; los ejemplos públicos usan datos sintéticos."),
    p("<b>GameVision / MatchVision</b> — Proyectos finales Android e iOS, ambos calificados con 9/10."),
    p("TECNOLOGÍAS", "Section"),
    p("<b>Producción:</b> PHP, Laravel, SQL Server, T-SQL, Slim 3, APIs REST, Angular, TypeScript, Android. &nbsp; <b>Mobile:</b> Kotlin, Jetpack Compose, Swift, SwiftUI. &nbsp; <b>IA aplicada:</b> Claude, Cursor, skills, MCP."),
    p("FORMACIÓN Y CERTIFICACIONES", "Section"),
    p("Máster en Desarrollo de Aplicaciones Móviles | Tokio School (2024-2026) | DAM, IES San Andrés (2021-2023).<br/><b>IA:</b> IBM AI Fundamentals (2026) | BIG School, Programación con Agentes (2026) | Elev8 School, IA y Agentes Autónomos (2026)."),
    p("IDIOMAS", "Section"),
    p("Español nativo | Inglés B2"),
]

doc = SimpleDocTemplate(OUTPUT, pagesize=A4, rightMargin=16 * mm, leftMargin=16 * mm, topMargin=12 * mm, bottomMargin=12 * mm, title="Alejandro Olivares Escapa - CV", author="Alejandro Olivares Escapa")
doc.build(story)
