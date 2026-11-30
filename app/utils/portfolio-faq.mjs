import career from '../../data/public-career.json' with { type: 'json' }
import { assistantLocale } from './assistant-response-policy.mjs'
import contact from '../../data/public-contact.json' with { type: 'json' }

/** @param {number} value @param {boolean} es */
const usd = (value, es) => 'US$' + value.toLocaleString(es ? 'de-DE' : 'en-US')
/** @param {boolean} es */
export const salaryRange = es => usd(contact.salaryUsdMonthly.min, es) + '–' + usd(contact.salaryUsdMonthly.max, es)
/** @param {boolean} es */
export const freelanceRate = es => usd(contact.freelanceUsdHourlyReference, es)
export const serviceScope = {
  es: ['Asistentes de IA, agentes de voz, RAG y automatización', 'Software a medida, MVP de SaaS e integraciones legacy', 'Datos en tiempo real, auditorías y modernización cloud', 'Ingeniería de plataformas, confiabilidad y rendimiento'],
  en: ['AI assistants, voice agents, RAG, and automation', 'Custom software, SaaS MVPs, and legacy integrations', 'Real-time data platforms, audits, and cloud modernization', 'Platform engineering, reliability, and performance'],
}
const cvUrl = new URL(contact.atsPath, 'https://oscarbahamonde.com').href

/** @param {string} input @param {string} locale */
export function publicPortfolioReply(input, locale) {
  if (typeof input !== 'string' || input.length > 200 || /[\n`]/.test(input)) return null
  const q = input.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase()
    .replace(/[’‘]/g, "'").replace(/^[¿¡\s]+|[?.!\s]+$/g, '')
  const es = assistantLocale(input, /\b(?:his|salary|hourly|phone|contact number|consultation)\b/.test(q) ? 'en' :
    /\b(?:salario|sueldo|tarifa|telefono|celular|consulta|ganaba)\b/.test(q) ? 'es' : locale) === 'es'
  // Keep unrelated technical/cost questions on the normal model path.
  if (/\b(?:aws|ec2|lambda|database|servidor(?:es)?|model|modelo|benchmark|openai|tokens?|rent|compute|other engineer)\b/.test(q) && !/\b(?:oscar|his|your|tuya|su tarifa)\b/.test(q)) return null
  // Only handle a direct career question here; architecture and experience questions go to the model.
  if (/^(?:que (?:roles|puestos) busca(?: oscar)?|que tipo de (?:rol|puesto) (?:busca|prefiere)(?: oscar)?|what (?:roles|jobs) (?:is oscar looking for|does oscar want|is he targeting)|(?:is oscar|is he) (?:interested in|looking for|targeting) (?:an? )?(?:fde|forward deployed engineer)(?: role| roles)?)(?:[,:].*)?$/.test(q))
    return es ? `La prioridad de Óscar es **${career.primaryTargetRole} (FDE)**: adaptar plataformas reutilizables y llevar soluciones a clientes. También considera roles de ${career.otherTargetRoles.join(' y ')}.`
      : `Oscar’s first choice is **${career.primaryTargetRole} (FDE)**: adapting reusable platforms and deploying solutions with customers. He also considers ${career.otherTargetRoles.join(' and ')} roles.`
  if (career.priorRemoteWorkWithUsTeams &&
      /^(?:puede (?:oscar )?trabajar|ha trabajado|can (?:oscar|he) work|has (?:oscar|he) worked)\b.{0,90}\b(?:ee\.?\s*uu|estados unidos|us[- ]based|u\.?s\.? teams?|american teams?|united states)\b/.test(q))
    return es ? `Sí. Óscar está en ${career.base.city}, Perú (${career.base.utcOffset}), y ya ha colaborado en remoto con equipos de EE. UU. La disponibilidad horaria se acuerda para cada puesto.`
      : `Yes. Oscar is based in ${career.base.city}, ${career.base.country} (${career.base.utcOffset}) and has worked remotely with US teams. Working hours can be agreed for each role.`
  const phone = '[' + contact.phoneLabel + '](tel:' + contact.phone + ')'
  const salaryIntent = /\b(?:salari[oy]|salarial(?:es)?|salary|sueldo|compensacion|compensation)\b/.test(q)
  const prospective = /\b(?:expected|expectations?|range|esperado|expectativas?|rango|pretension)\b/.test(q)
  const pastPay = !prospective && /\b(?:ganaba|ganabas|pagaban|earned|did.{0,30}earn|paid|previous salary|prior salary|salario anterior|historial salarial|salary history)\b/.test(q)
  if (pastPay && /\bglobant\b/.test(q) && !/\b(?:any|every|all employers|todos|cada empleador)\b/.test(q))
    return es ? `En Globant, Óscar ganaba aproximadamente **${usd(contact.globantUsdMonthlyApproxHistorical, true)} al mes**. Es una cifra histórica.`
      : `At Globant, Oscar earned approximately **${usd(contact.globantUsdMonthlyApproxHistorical, false)} per month**. That is historical compensation.`
  if (pastPay && (salaryIntent || /\b(?:ganaba|pagaban)\b/.test(q)))
    return es ? 'No tengo una cifra pública verificada para ese historial salarial.' : 'I do not have a verified public figure for that salary history.'
  const hourly = /^(?:tu |su |el )?(?:tarifa por hora|hourly rate|his hourly rate|your hourly rate|freelance rate)$/.test(q) ||
    /^(?:how much|what(?:'s| is)|cuanto|cual(?: es| seria)?)\b.{0,125}\b(?:per hour|an hour|hourly|por hora|tarifa freelance)\b/.test(q)
  const hourlyReply = es
    ? `La referencia freelance es **${freelanceRate(true)}/h**. Los proyectos con entregables definidos se cotizan por alcance.`
    : `The indicative freelance rate is **${freelanceRate(false)}/h**. Projects with defined deliverables are quoted by scope.`
  if (salaryIntent && (prospective || /^(?:what|how much|cuanto|cual|en que rango)\b/.test(q)) && !/\b(?:my|our|mi|nuestro|employees|empleados)\b/.test(q)) {
    const fde = /\b(?:fde|forward deployed|senior (?:ai engineer|role|roles)|puesto senior)\b/.test(q)
    const salary = fde
      ? es
        ? `Para un rol FDE o senior, la referencia inicial es **${usd(contact.fdeUsdMonthlyStartingReference, true)} al mes**, según el alcance, la plataforma y el paquete total.`
        : `For an FDE or senior role, Oscar’s starting reference is **${usd(contact.fdeUsdMonthlyStartingReference, false)} per month**, depending on scope, platform complexity, and total compensation.`
      : es
        ? `La expectativa salarial general de Óscar es de **${salaryRange(true)} al mes**, según el alcance y las responsabilidades.`
        : `Oscar’s general salary expectation is **${salaryRange(false)} per month**, depending on scope and responsibilities.`
    return hourly ? salary + '\n\n' + hourlyReply : salary
  }
  if (hourly) return hourlyReply
  if (/\b(?:otro|otra|other|client(?:e)?|recruiter|reclutador|empleador|employer)\b/.test(q)) return null
  const directNumber = /^(?:his |your |oscar'?s |su |tu |el )?(?:numero(?: de (?:telefono|contacto))?|telefono|celular|contact number|phone(?: number)?|whatsapp)$/.test(q) ||
    /^(?:what(?:'s| is)|can (?:i|you)|could (?:i|you)|cual(?: es)?|pasame|dame|me (?:das|pasas|compartes)|(?:puedo|como) (?:llamar|contactar|escribir)|donde (?:vive|esta)|en que ciudad(?: vive| reside)?)\b.{0,110}\b(?:contact number|phone(?: number)?|telephone|mobile number|numero(?: de (?:telefono|contacto))?|telefono|celular|whatsapp)\b/.test(q)
  const location = /^(?:where (?:does (?:he|oscar) live|is (?:he|oscar) (?:based|located))|donde (?:vive|reside|esta) (?:oscar)?|en que ciudad (?:vive|reside)(?: oscar)?|ubicacion)(?:$| and | y )/.test(q) ||
    /^(?:donde (?:vive|reside)|en que ciudad (?:vive|reside))$/.test(q)
  const number = directNumber || (location && /\b(?:and|y)\b.{0,50}\b(?:phone(?: number)?|contact number|numero|telefono|celular)\b/.test(q))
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
  if (/^(?:how much (?:does|is)|cuanto (?:cobra|cuesta))\b.{0,65}\b(?:30 minute(?:s)? consultation|30-minute consultation|consulta de 30 minutos)\b/.test(q) || /^(?:(?:que incluye|cuanto cuesta) (?:una |la )?consulta(?: de s\/20)?|what(?:'s| is) included in (?:the |a )?(?:s\/20 )?consultation|how much is (?:the |a )?(?:technical )?consultation)$/.test(q))
    return es ? 'La consulta cuesta **S/20 por 30 minutos**. Sirve para conversar sobre un problema técnico, revisar opciones y definir el siguiente paso. No incluye implementación.' : 'A **30-minute consultation is S/20**. It is for discussing a technical problem, reviewing options, and defining the next step. It does not include implementation.'
  if (/^(?:cuanto (?:cobras?|cuesta|vale)|cual es el precio|how much (?:is|does|would)|what(?:'s| is) the price)\b.{0,100}\b(?:landing|pagina web|sitio web|website|ecommerce|tienda online|saas|mvp|chatbot|asistente de ia|ai assistant|integracion|integration|auditoria|audit)\b/.test(q))
    return es
      ? 'No hay un precio fijo. Óscar cotiza según el alcance, los entregables y las integraciones. ¿Qué tendría que incluir para que te sirva?'
      : 'There’s no fixed price. Oscar quotes based on scope, deliverables, and integrations. What would it need to include to be useful to you?'
  return null
}
