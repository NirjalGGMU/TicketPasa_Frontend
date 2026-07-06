import { QRCodeSVG } from 'qrcode.react'

export default function TicketQRCode({ value, size = 160 }) {
  return (
    <div className="bg-white p-3 rounded-xl inline-flex shadow-lg">
      <QRCodeSVG value={value} size={size} bgColor="#ffffff" fgColor="#0d0d0d" level="M" />
    </div>
  )
}
