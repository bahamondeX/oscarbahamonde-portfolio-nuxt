import contact from '../../data/public-contact.json' with { type: 'json' }

/** @param {number} value @param {boolean} es */
const usd = (value, es) => 'US$' + value.toLocaleString(es ? 'de-DE' : 'en-US')
/** @param {boolean} es */
export const salaryRange = es => usd(contact.salaryUsdMonthly.min, es) + '–' + usd(contact.salaryUsdMonthly.max, es)
/** @param {boolean} es */
export const freelanceRate = es => usd(contact.freelanceUsdHourlyReference, es)
export const serviceScope = {
  es: ['Asistentes de IA, agentes de voz, RAG y automatización', 'Plataformas web, SaaS, e-commerce e integraciones', 'Plataformas de datos, auditorías y modernización cloud', 'Ingeniería de plataformas, confiabilidad y rendimiento'],
  en: ['AI assistants, voice agents, RAG, and automation', 'Web platforms, SaaS, e-commerce, and integrations', 'Data platforms, audits, and cloud modernization', 'Platform engineering, reliability, and performance'],
}
const cvUrl = 'https://oscarbahamonde.com/cv/Oscar_Bahamonde_ATS_2026.pdf'

/** @param {string} input @param {string} locale */
export function publicPortfolioReply(input, locale) {
  if (typeof input !== 'string' || input.length > 200 || /[\n`]/.test(input)) return null
  const q = input.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[’‘]/g, "'").replace(/^[¿¡\s]+|[?.!\s]+$/g, '')
  const es = /\b(?:cual|cuanto|cuanta|que|donde|como|tiene|quisiera|puedo|puedes|puede|pasame|dame|salario|sueldo|tarifa|telefono|celular|cobras|cobra|vives|vive|servicios|ofreces|consulta|trabajas|numero|ubicacion|contactarlo)\b/.test(q) ||
    (!/\b(?:how|what|where|does|his|hourly|expected|salary|phone|services|contact|hiring|consultation|resume)\b/.test(q) && locale === 'es')
  // Keep unrelated technical/cost questions on the normal model path.
  if (/\b(?:aws|ec2|lambda|database|servidor(?:es)?|model|modelo|benchmark|openai|tokens?|rent|compute|other engineer)\b/.test(q) && !/\b(?:oscar|his|your|tuya|su tarifa)\b/.test(q)) return null
  const phone = '[' + contact.phoneLabel + '](tel:' + contact.phone + ')'
  if (/\b(?:salari[oy]|salary|sueldo|compensacion|compensation|pay|pagaban|ganaba|earned)\b/.test(q) &&
      /\b(?:previous|past|before|historical|history|employers?|earned|earn at|used to|ganaba|anterior(?:es)?|historico|exempleador|globant|dynata|pronti|huawei|telefonica)\b/.test(q))
    return es ? 'Óscar no ha publicado su historial salarial.' : 'Oscar has not published his salary history.'
  if (/^(?:his |oscar'?s |your )?(?:salary expectation(?:s)?|expected salary|salary range|expectativa(?:s)? salariales?|salario esperado|rango salarial|sueldo esperado)$/.test(q) ||
      /^(?:what(?:'s| is| are)|how much (?:does|would)|cuanto|cual(?: es| seria)?|en que rango)\b.{0,105}\b(?:expected salary|salary expectations?|salary range|compensation expectations?|expectativa(?:s)? salarial(?:es)?|salario|sueldo|compensacion)\b/.test(q) ||
      /^(?:how much (?:does|would) (?:he|oscar) (?:expect|want) (?:to earn|in salary)|cuanto (?:espera|quisiera) (?:ganar|cobrar))\b/.test(q))
    return es
      ? `La expectativa salarial de Óscar es de **${salaryRange(true)} al mes**, según el alcance y las responsabilidades del puesto. Si estás contratando, comparte el rol y el contexto en ${contact.email}.`
      : `Oscar’s salary expectation is **${salaryRange(false)} per month**, depending on the scope and responsibilities of the role. If you’re hiring, send the role and context to ${contact.email}.`
  if (/^(?:tu |su |el )?(?:tarifa por hora|hourly rate|his hourly rate|your hourly rate|freelance rate)$/.test(q) ||
      /^(?:how much|what(?:'s| is)|cuanto|cual(?: es| seria)?)\b.{0,85}\b(?:per hour|an hour|hourly|por hora|tarifa freelance)\b/.test(q))
    return es
      ? `La referencia freelance de Óscar es **${freelanceRate(true)}/h**, ajustable según el alcance. Para proyectos con entregables definidos, prepara una cotización por proyecto.`
      : `Oscar’s indicative freelance rate is **${freelanceRate(false)}/h**, depending on scope. For projects with defined deliverables, he quotes by project.`
  if (/\b(?:otro|otra|other|client(?:e)?|recruiter|reclutador|empleador|employer)\b/.test(q)) return null
  const number = /^(?:his |your |oscar'?s |su |tu |el )?(?:numero(?: de (?:telefono|contacto))?|telefono|celular|contact number|phone(?: number)?|whatsapp)$/.test(q) ||
    /^(?:what(?:'s| is)|can (?:i|you)|could (?:i|you)|cual(?: es)?|pasame|dame|me (?:das|pasas|compartes)|(?:puedo|como) (?:llamar|contactar|escribir)|donde (?:vive|esta)|en que ciudad(?: vive| reside)?)\b.{0,110}\b(?:contact number|phone(?: number)?|telephone|mobile number|numero(?: de (?:telefono|contacto))?|telefono|celular|whatsapp)\b/.test(q)
  const location = /^(?:where (?:does (?:he|oscar) live|is (?:he|oscar) (?:based|located))|donde (?:vive|reside|esta) (?:oscar)?|en que ciudad (?:vive|reside)(?: oscar)?|ubicacion)(?:$| and | y )/.test(q) ||
    /^(?:donde (?:vive|reside)|en que ciudad (?:vive|reside))$/.test(q)
  if (number || location) {
    const city = es ? 'Óscar está en Lima, Perú.' : 'Oscar is based in Lima, Peru.'
    const details = es ? `Su teléfono público es **${phone}**. También puedes escribirle a ${contact.email}.` : `His public phone number is **${phone}**. You can also email ${contact.email}.`
    return [location ? city : '', number ? details : ''].filter(Boolean).join(' ')
  }
  if (/^(?:what services (?:does oscar offer|do you offer|does he offer)|what (?:kind of )?services (?:are available|can you offer)|que servicios ofrece(?:s)?(?: oscar)?|que servicios tiene(?: oscar)?|servicios|queria saber que servicios ofrece(?:s)?)$/.test(q))
    return (es ? 'Óscar puede ayudarte con:' : 'Oscar can help with:') + '\n\n' +
      serviceScope[es ? 'es' : 'en'].map(x => '- ' + x).join('\n') + '\n\n' +
      (es ? '¿Qué te gustaría construir o mejorar?' : 'What are you looking to build or improve?')
  if (/^(?:donde (?:puedo )?(?:ver|descargar) (?:el |su )?(?:cv|curriculum)(?: para ats)?|where (?:can i |do i )?(?:download|find) (?:the |his |oscar'?s )?(?:ats )?(?:cv|resume)|cv ats)$/.test(q))
    return es ? `Puedes descargar el [CV para ATS](${cvUrl}) en PDF.` : `You can download Oscar’s [ATS-friendly résumé](${cvUrl}) as a PDF.`
  if (/^(?:(?:que incluye|cuanto cuesta) (?:una |la )?consulta(?: de s\/20)?|what(?:'s| is) included in (?:the |a )?(?:s\/20 )?consultation|how much is (?:the |a )?(?:technical )?consultation)$/.test(q))
    return es ? 'La consulta cuesta **S/20 por 30 minutos**. Sirve para conversar sobre un problema técnico, revisar opciones y definir el siguiente paso. No incluye implementación.' : 'A **30-minute consultation is S/20**. It is for discussing a technical problem, reviewing options, and defining the next step. It does not include implementation.'
  return null
}
