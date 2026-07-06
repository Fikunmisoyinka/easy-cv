import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportAsImage(element: HTMLElement, filename: string, withWatermark: boolean): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  })

  if (withWatermark) {
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.save()
      ctx.globalAlpha = 0.12
      ctx.font = 'bold 48px Inter, sans-serif'
      ctx.fillStyle = '#6366f1'
      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.rotate(-Math.PI / 6)
      ctx.textAlign = 'center'
      ctx.fillText('EASY CV', 0, 0)
      ctx.restore()
    }
  }

  const link = document.createElement('a')
  link.download = `${filename}.png`
  link.href = canvas.toDataURL('image/png')
  link.click()
}

export async function exportAsPdf(element: HTMLElement, filename: string, withWatermark: boolean): Promise<void> {
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: '#ffffff',
    logging: false,
  })

  if (withWatermark) {
    const ctx = canvas.getContext('2d')
    if (ctx) {
      ctx.save()
      ctx.globalAlpha = 0.12
      ctx.font = 'bold 48px Inter, sans-serif'
      ctx.fillStyle = '#6366f1'
      ctx.translate(canvas.width / 2, canvas.height / 2)
      ctx.rotate(-Math.PI / 6)
      ctx.textAlign = 'center'
      ctx.fillText('EASY CV', 0, 0)
      ctx.restore()
    }
  }

  const imgData = canvas.toDataURL('image/png')
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' })
  const pdfWidth = pdf.internal.pageSize.getWidth()
  const pdfHeight = pdf.internal.pageSize.getHeight()
  const imgWidth = canvas.width
  const imgHeight = canvas.height
  const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight)
  const width = imgWidth * ratio
  const height = imgHeight * ratio
  const x = (pdfWidth - width) / 2
  const y = 10

  pdf.addImage(imgData, 'PNG', x, y, width, height)
  pdf.save(`${filename}.pdf`)
}
