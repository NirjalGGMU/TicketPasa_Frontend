import html2canvas from 'html2canvas-pro'
import jsPDF from 'jspdf'

export async function downloadTicketAsPDF(bookingId) {
  const node = document.getElementById('ticket-to-download')
  if (!node) throw new Error('Ticket element not found')

  const canvas = await html2canvas(node, {
    backgroundColor: '#0d0d0d',
    scale: 2,
    useCORS: true,
  })

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' })

  const pageWidth = pdf.internal.pageSize.getWidth()
  const pageHeight = pdf.internal.pageSize.getHeight()
  const margin = 10
  const maxWidth = pageWidth - margin * 2
  const maxHeight = pageHeight - margin * 2

  const ratio = Math.min(maxWidth / canvas.width, maxHeight / canvas.height)
  const imgWidth = canvas.width * ratio
  const imgHeight = canvas.height * ratio
  const x = (pageWidth - imgWidth) / 2
  const y = (pageHeight - imgHeight) / 2

  pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight)
  pdf.save(`TicketPasa-${bookingId}.pdf`)
}
