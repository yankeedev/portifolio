import PDFDocument from 'pdfkit'
import fs from 'node:fs'
import path from 'node:path'

const outputDir = path.resolve('public')
const outputPath = path.join(outputDir, 'Emery-Barame-CV.pdf')

fs.mkdirSync(outputDir, { recursive: true })

const doc = new PDFDocument({
  size: 'A4',
  margin: 48,
  bufferPages: true,
  info: {
    Title: 'Emery Barame - CV',
    Author: 'Emery Barame',
    Subject: 'CV for internship and entry-level software engineering roles',
  },
})

const stream = fs.createWriteStream(outputPath)
doc.pipe(stream)

const color = {
  ink: '#17203A',
  muted: '#5D6785',
  accent: '#6D5EFC',
  teal: '#0EA5B7',
  line: '#DCE2F2',
}

const rightEdge = doc.page.width - 48

function rule() {
  doc
    .moveTo(48, doc.y + 4)
    .lineTo(rightEdge, doc.y + 4)
    .strokeColor(color.line)
    .lineWidth(1)
    .stroke()
  doc.moveDown(0.45)
}

function section(title) {
  doc.moveDown(0.7)
  doc.font('Helvetica-Bold').fontSize(10.5).fillColor(color.accent).text(title.toUpperCase())
  rule()
}

function body(text, size = 9.5) {
  doc.font('Helvetica').fontSize(size).fillColor(color.ink).text(text, { lineGap: 3 })
}

function role(title, organization, period, bullets) {
  doc.font('Helvetica-Bold').fontSize(10.5).fillColor(color.ink).text(`${title} - ${organization}`)
  doc.font('Helvetica').fontSize(9).fillColor(color.muted).text(period)
  doc.moveDown(0.2)
  bullets.forEach((bullet) => {
    doc
      .font('Helvetica')
      .fontSize(9.5)
      .fillColor(color.ink)
      .text(`-  ${bullet}`, { indent: 10, lineGap: 2 })
  })
  doc.moveDown(0.45)
}

// Header

doc.rect(48, doc.y, 46, 4).fill(color.accent)
doc.moveDown(0.5)

doc.font('Helvetica-Bold').fontSize(24).fillColor(color.ink).text('EMERY BARAME')
doc.font('Helvetica').fontSize(10.5).fillColor(color.accent).text('Aspiring Software Engineer')
doc.moveDown(0.25)
doc
  .font('Helvetica')
  .fontSize(9)
  .fillColor(color.muted)
  .text('Kigali, Rwanda   |   emerybarame@gmail.com   |   Discord: angry_dolphin')
doc
  .font('Helvetica')
  .fontSize(9)
  .fillColor(color.muted)
  .text('LinkedIn: linkedin.com/in/emery-barame-610297288/')
doc
  .font('Helvetica')
  .fontSize(9)
  .fillColor(color.muted)
  .text('Stack Overflow: stackoverflow.com/users/33345222/yankee')

// Profile

section('Professional Profile')
body(
  'Seeking an internship or entry-level software engineering position to leverage software development skills in a dynamic team. Junior developer with a strong foundation in Java, React, Python and DevOps, currently completing a Bachelor of Software Engineering at ALU with a 3.8/4.0 GPA.',
)

// Education

section('Education')
doc.font('Helvetica-Bold').fontSize(10.5).fillColor(color.ink).text('Bachelor of Software Engineering')
doc
  .font('Helvetica')
  .fontSize(9.5)
  .fillColor(color.muted)
  .text('African Leadership University (ALU)   |   Kigali, Rwanda   |   Expected 2027   |   GPA 3.8/4.0')

// Experience

section('Work & Internship Experience')

role('Patient Care Representative', 'Frontier Policlinic', '2025 - 2026', [
  'Managed patient inquiries, registration and service workflows.',
  'Coordinated daily service operations between patients and care teams.',
])

role('Software Engineering Intern', 'ICP Dev Rwanda Blockchain', '2025', [
  'Worked on medical systems and supported server bug fixing.',
  'Assisted with payment method integration.',
])

role('Internship Training', 'ICP Dev Blockchain Internship Training', '2024 - 2025', [
  'Assisted with project budgeting and resource planning.',
  'Researched emerging software trends and competitive strategy.',
])

// Skills

section('Technical & Professional Skills')
body('Java, JavaScript, React, Python, DevOps (Git, Docker, CI/CD)')
body('Project management, public relations, teamwork, time management, effective communication')

// Languages

section('Languages')
body('English - Fluent   |   French - Basic knowledge')

// Footer

doc.moveDown(1)
rule()
doc
  .font('Helvetica-Oblique')
  .fontSize(8.5)
  .fillColor(color.muted)
  .text('Available for internships and entry-level software engineering roles.', {
    align: 'center',
  })

doc.end()

stream.on('finish', () => {
  console.log(`Generated ${outputPath}`)
})

stream.on('error', (error) => {
  console.error(error)
  process.exitCode = 1
})
