function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  const resendApiKey = process.env.RESEND_API_KEY
  const targetEmail = process.env.BOOKING_EMAIL
  const fromEmail = process.env.FROM_EMAIL || 'Taxi Paris <onboarding@resend.dev>'

  if (!resendApiKey || !targetEmail) {
    return res.status(500).json({
      error:
        'Configuration serveur incomplète : ajoutez RESEND_API_KEY et BOOKING_EMAIL dans les variables d’environnement Vercel (ou .env.local).',
    })
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {}
    const {
      clientName = '',
      countryCode = '+33',
      clientPhone = '',
      pickupAddress = '',
      dropoffAddress = '',
      pickupDate = '',
      pickupTime = '',
      vehicleLabel = 'Voiture Normale',
    } = body

    if (
      clientName.trim().length < 2 ||
      clientPhone.trim().length < 5 ||
      pickupAddress.trim().length < 3 ||
      dropoffAddress.trim().length < 3 ||
      !pickupDate ||
      !pickupTime
    ) {
      return res.status(400).json({ error: 'Veuillez remplir tous les champs obligatoires.' })
    }

    const cleanedLocal = clientPhone.trim().replace(/^0+/, '')
    const formattedPhoneDisplay = `${countryCode} ${cleanedLocal}`.trim()
    const telHref = `tel:${countryCode}${cleanedLocal.replace(/\s+/g, '')}`

    const [y, m, d] = pickupDate.split('-')
    const dateFr = y && m && d ? `${d}/${m}/${y}` : pickupDate

    const subject = `🚕 Réservation Taxi — ${clientName.trim()} (${dateFr} à ${pickupTime})`

    const textContent = [
      'NOUVELLE RÉSERVATION TAXI (PARIS & BANLIEUE)',
      '',
      `Client : ${clientName.trim()}`,
      `Téléphone : ${formattedPhoneDisplay}`,
      `Véhicule : ${vehicleLabel}`,
      `Adresse de récupération : ${pickupAddress.trim()}`,
      `Adresse de destination : ${dropoffAddress.trim()}`,
      `Date & Heure : ${dateFr} à ${pickupTime}`,
    ].join('\n')

    const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 14px; overflow: hidden; background: #ffffff; color: #0B0D11;">
        <div style="background: #0B0D11; padding: 18px 24px; border-bottom: 4px solid #F7BE27;">
          <h2 style="margin: 0; color: #F7BE27; font-size: 18px;">🚕 Nouvelle Réservation Taxi</h2>
          <p style="margin: 4px 0 0; color: #cbd5e1; font-size: 13px;">Paris &amp; Banlieue — www.taxi2paris.fr</p>
        </div>
        <div style="padding: 24px;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #64748b; width: 42%;"><strong>Nom du client</strong></td>
              <td style="padding: 8px 0; font-weight: bold;">${escapeHtml(clientName.trim())}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Téléphone</strong></td>
              <td style="padding: 8px 0; font-weight: bold;">
                <a href="${escapeHtml(telHref)}" style="color: #0B0D11; text-decoration: underline;">${escapeHtml(formattedPhoneDisplay)}</a>
              </td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Type de véhicule</strong></td>
              <td style="padding: 8px 0;">${escapeHtml(vehicleLabel)}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Récupération</strong></td>
              <td style="padding: 8px 0; font-weight: bold;">${escapeHtml(pickupAddress.trim())}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Destination</strong></td>
              <td style="padding: 8px 0; font-weight: bold;">${escapeHtml(dropoffAddress.trim())}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #64748b;"><strong>Date &amp; Heure</strong></td>
              <td style="padding: 8px 0; font-weight: bold;">${escapeHtml(dateFr)} à ${escapeHtml(pickupTime)}</td>
            </tr>
          </table>

          <div style="margin-top: 22px; text-align: center;">
            <a href="${escapeHtml(telHref)}" style="display: inline-block; background: #F7BE27; color: #0B0D11; font-weight: bold; text-decoration: none; padding: 12px 24px; border-radius: 10px; font-size: 14px;">
              📞 Appeler le client (${escapeHtml(formattedPhoneDisplay)})
            </a>
          </div>
        </div>
      </div>
    `

    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${resendApiKey.trim()}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [targetEmail.trim()],
        subject,
        text: textContent,
        html: htmlContent,
      }),
    })

    if (!response.ok) {
      const errData = await response.json().catch(() => ({}))
      return res.status(502).json({
        error:
          errData.message ||
          'Échec d’envoi de l’email de réservation. Vérifiez RESEND_API_KEY et BOOKING_EMAIL.',
      })
    }

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(500).json({
      error:
        'Une erreur technique est survenue lors de l’envoi. Vous pouvez nous appeler directement au 01 59 17 61 61.',
    })
  }
}
