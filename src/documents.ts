import type { PaperDoc } from './types';

export const DOCS: PaperDoc[] = [
  {
    id: 'harbor-4b',
    title: 'Residential Lease — Unit 4B, 218 Harbor Street',
    kind: 'lease',
    parties: 'Harbor Court LLC (“Landlord”) and the undersigned Tenant',
    fileNo: 'HC-4B-2026',
    preamble:
      'THIS RESIDENTIAL LEASE is made as of the date signed below, for the dwelling described herein. Tenant acknowledges having read every clause. Headings are for convenience only.',
    clauses: [
      {
        id: 'lease-parties',
        heading: '1. Parties',
        body: 'Landlord: Harbor Court LLC, a limited liability company, managing agent The Keystone Desk. Tenant: the person(s) signing the last page. Only named Tenants may occupy the Premises. Occupancy by any other adult for more than seven (7) nights in a calendar month is a default.',
        risk: 'ok',
      },
      {
        id: 'lease-premises',
        heading: '2. Premises',
        body: 'Landlord leases to Tenant Unit 4B, 218 Harbor Street, a one-bedroom apartment of approximately 520 square feet, together with one unassigned surface parking space, if available. Storage, roof, and laundry room are common areas, not part of the Premises. Square footage is approximate and not a representation.',
        risk: 'ok',
      },
      {
        id: 'lease-term',
        heading: '3. Term',
        body: 'The initial term begins September 1, 2026 and ends August 31, 2027 (the “Initial Term”). Tenant shall not take possession until the first month’s rent, the deposit, and the move-in administrative fee have cleared. Possession is not guaranteed on the start date if the prior occupant has not vacated; rent still accrues.',
        risk: 'warn',
      },
      {
        id: 'lease-rent',
        heading: '4. Rent',
        body: 'Base rent is One Thousand Eight Hundred Forty Dollars (US$1,840.00) per month, due on the first calendar day, without invoice, demand, or offset. Payment by Landlord’s portal only. Cash, personal check, and third-party money orders are not accepted. Rent is not reduced for interruption of common-area services.',
        risk: 'ok',
      },
      {
        id: 'lease-auto-renew',
        heading: '5. Automatic Renewal',
        body: 'UNLESS Tenant delivers written notice of non-renewal to Landlord’s office (not by email or portal message) at least ninety (90) days before the last day of the then-current term, this Lease SHALL AUTOMATICALLY RENEW for successive terms of twelve (12) months each, at a rent equal to the then-current rent plus the greater of eight percent (8%) or the increase Landlord publishes for new leases in the building. Landlord may also elect not to renew by notice at any time before the last day of the term. A late or defective notice is void. Holding over after a valid non-renewal is a tenancy at sufferance at two hundred percent (200%) of the last rent, payable daily.',
        risk: 'bad',
      },
      {
        id: 'lease-deposit',
        heading: '6. Security Deposit',
        body: 'Upon signing, Tenant shall deposit with Landlord a security deposit in an amount Landlord deems reasonable, which may be commingled with Landlord’s general funds. Landlord may apply the deposit to any cost, loss, fee, rent, or “other amount Landlord determines is owed,” including after Tenant has vacated. Landlord is not required to itemize deductions or to return any remainder within a stated number of days. Interest, if any, belongs to Landlord. Tenant may not treat the deposit as last month’s rent.',
        risk: 'bad',
      },
      {
        id: 'lease-entry',
        heading: '7. Access and Entry',
        body: 'Landlord, its agents, contractors, and prospective purchasers or tenants may enter the Premises at any time Landlord considers reasonable, for any purpose connected with the building, marketing, inspection, repairs (whether or not requested), pest control, or showing. “Reasonable notice” means whatever notice Landlord is able to give under the circumstances, including a knock, a text after entry, or no notice in Landlord’s sole judgment. Tenant’s absence is consent. Refusal of entry is a default. Landlord is not liable for property disturbed during entry.',
        risk: 'bad',
      },
      {
        id: 'lease-utilities',
        heading: '8. Utilities',
        body: 'Tenant shall place electricity, gas, and internet in Tenant’s name before move-in and keep them current. Water, sewer, and trash are billed back as a “utility reconciliation” using a formula of Landlord’s choosing, which may include vacant units and common areas. Landlord may change providers without notice. Interruption is not a constructive eviction.',
        risk: 'warn',
      },
      {
        id: 'lease-maintenance',
        heading: '9. Maintenance',
        body: 'Tenant shall keep the Premises in good order and shall repair, at Tenant’s sole expense, any condition costing Four Hundred Dollars (US$400) or less, including wear. Landlord’s repair obligation is limited to the building structure and systems, and only after written notice and a commercially reasonable time. Tenant waives any claim for mold, pests, or temperature unless Landlord’s willful misconduct is proven. HVAC filters are Tenant’s cost.',
        risk: 'warn',
      },
      {
        id: 'lease-fees',
        heading: '10. Fees (non-refundable)',
        body: 'In addition to rent, Tenant shall pay, when invoiced: a move-in administrative fee of $250; a monthly “community enhancement” fee of $45; a portal convenience fee of 3.9% of any amount paid; a package-room fee of $15/month if Tenant receives more than three parcels; key or fob replacement $250 each; lock change $400; and a lease-break fee equal to three (3) months’ then-current rent plus any unamortized concessions, which Tenant agrees is liquidated damages and not a penalty. Fees may be increased on thirty (30) days’ posted notice. Non-payment of a fee is non-payment of rent.',
        risk: 'bad',
      },
      {
        id: 'lease-late',
        heading: '11. Late Charges and Returned Payments',
        body: 'Rent not posted to Landlord’s account by 11:59 p.m. on the first is late. A late charge of $85 plus $15 per day thereafter accrues automatically, without notice. A returned or reversed payment is $75 plus the late charge. Partial payments may be applied in any order Landlord elects, including to fees first, and do not waive default.',
        risk: 'warn',
      },
      {
        id: 'lease-pets',
        heading: '12. Pets and Animals',
        body: 'No animals except an assistance animal required by law. Unauthorized animals are a default. A pet found on the Premises triggers a $400 inspection fee per occurrence and immediate removal at Tenant’s expense. Emotional-support documentation must be submitted on Landlord’s form before the animal is present.',
        risk: 'ok',
      },
      {
        id: 'lease-early',
        heading: '13. Early Termination',
        body: 'Tenant has no right to terminate before the end of the then-current term. If Tenant vacates early, Tenant remains liable for rent, fees, and concessions through the later of (a) the end of the term or (b) the date a replacement tenant approved solely by Landlord begins paying full rent, plus the lease-break fee in §10. Landlord has no duty to re-let. Military and statutory exceptions, if any, apply only to the extent they cannot be waived, and Tenant hereby waives them to the maximum extent permitted.',
        risk: 'bad',
      },
      {
        id: 'lease-law',
        heading: '14. Governing Law; Waiver',
        body: 'This Lease is governed by the law of the state where the Premises are located, without regard to conflicts principles. Jury trial is waived. Tenant shall pay Landlord’s attorneys’ fees on any dispute, including unfiled disputes. Invalid provisions are severed. This writing is the entire agreement. Tenant has had the opportunity to obtain independent legal advice and signs without relying on any oral statement.',
        risk: 'ok',
      },
    ],
  },
  {
    id: 'northline-sow',
    title: 'Statement of Work — Northline Market website',
    kind: 'sow',
    parties: 'Avery Chen, independent designer (“Designer”) and Northline Market LLC (“Client”)',
    fileNo: 'NL-WEB-09',
    preamble:
      'This Statement of Work describes a marketing-site redesign. It is the entire agreement for the work described. Designer is not Client’s employee. No purchase order amends this SOW unless both parties sign.',
    clauses: [
      {
        id: 'sow-parties',
        heading: '1. Parties and relationship',
        body: 'Designer is an independent contractor. Nothing in this SOW creates a partnership, joint venture, or employment. Designer shall provide tools, software, and workspace. Client will not withhold taxes. Designer may name a subcontractor only with Client’s prior written consent, not to be unreasonably withheld.',
        risk: 'ok',
      },
      {
        id: 'sow-scope',
        heading: '2. Scope',
        body: 'Designer will design and implement a public marketing website for Northline Market: home, about, weekly stall directory, and a contact form that emails a Client-supplied address. Content is supplied by Client in writing. Stock photography, copywriting, photography direction, paid ads, SEO retainers, and native apps are out of scope.',
        risk: 'ok',
      },
      {
        id: 'sow-revisions',
        heading: '3. Revisions',
        body: 'Designer shall revise the work until Client is satisfied. There is no cap on rounds, no definition of “satisfied,” and no freeze date. Comments may arrive by email, chat, or verbal aside and are effective when Client considers them sent. Designer shall start each revision within one (1) business day. Time spent on revisions is included in the fixed fee and is not billable as extra, even if the requested change alters scope.',
        risk: 'bad',
      },
      {
        id: 'sow-ip',
        heading: '4. Intellectual property',
        body: 'Upon execution of this SOW (and not upon payment), Designer hereby irrevocably assigns to Client all right, title, and interest in and to all work product, including but not limited to layouts, code, components, design systems, fonts Designer has created or adapted, wireframes, and any pre-existing tools, libraries, snippets, or plugins Designer uses in the work. Designer waives moral rights to the extent permitted. Designer shall not reuse any assigned material in other client work. Third-party licenses, if any, shall be obtained in Client’s name at Designer’s expense.',
        risk: 'bad',
      },
      {
        id: 'sow-payment',
        heading: '5. Fees and payment',
        body: 'Fixed fee: Six Thousand Dollars (US$6,000.00), invoiced fifty percent (50%) at kickoff and fifty percent (50%) at launch. Invoices are due net ninety (90) days from invoice date. Late invoices accrue no interest for the first sixty (60) days after due, then one percent (1%) per month. Client may withhold any invoice in whole or in part pending “acceptance,” which Client may grant or deny in its discretion. Designer shall continue work during any withhold. Expenses over $25 require prior email approval.',
        risk: 'bad',
      },
      {
        id: 'sow-cancel',
        heading: '6. Cancellation',
        body: 'Client may cancel this SOW at any time, for any reason or no reason, by email. Upon cancellation Client shall pay only for milestones Client has formally accepted in writing before the cancel notice; work in progress, research, unused comps, and reserved calendar time are not payable. There is no kill fee, no notice period, and no payment for time already spent on an unaccepted milestone. Designer may not cancel except for Client’s uncured non-payment of forty-five (45) days, and then only after a further ten (10) days’ written notice.',
        risk: 'bad',
      },
      {
        id: 'sow-timeline',
        heading: '7. Timeline',
        body: 'Target launch is six (6) weeks from kickoff, provided Client supplies copy, photos, and stall data in week one. Dates are targets, not commitments, as to Client. Designer’s delay of more than three (3) business days is a material breach. Client delay does not extend Designer’s dates unless Client agrees in writing. Launch means the site is reachable at a Client domain; content completeness is irrelevant.',
        risk: 'warn',
      },
      {
        id: 'sow-changes',
        heading: '8. Change orders',
        body: 'Work outside §2 may be requested informally. If Designer performs it, it is deemed included in the fixed fee unless the parties have signed a change order before the work began. Client’s project manager may bind Client. Silence is acceptance of Client’s description of scope.',
        risk: 'warn',
      },
      {
        id: 'sow-warranty',
        heading: '9. Warranty and bugs',
        body: 'Designer warrants the site will be “generally acceptable” in current Chrome on desktop for fourteen (14) days after launch. All other warranties, express or implied, including merchantability and fitness, are disclaimed. After fourteen days, fixes are a new engagement. Mobile, Safari, accessibility, and form-delivery issues are courtesy, not warranty. Client’s sole remedy is re-performance; refunds are excluded.',
        risk: 'warn',
      },
      {
        id: 'sow-confidential',
        heading: '10. Confidentiality',
        body: 'Each party shall keep the other’s non-public business information confidential for two (2) years, except information that is public, independently developed, or required by law. Designer may show the finished site in a portfolio after launch unless Client objects in writing. Source files remain confidential even after assignment.',
        risk: 'ok',
      },
      {
        id: 'sow-contractor',
        heading: '11. Non-solicit; publicity',
        body: 'During the SOW and for twelve (12) months after, Designer shall not solicit Client’s employees or stall vendors. Client may name Designer in press at Client’s option. Designer shall not issue a case study without Client’s prior written approval, which may be withheld.',
        risk: 'ok',
      },
      {
        id: 'sow-liability',
        heading: '12. Liability',
        body: 'Designer’s aggregate liability under this SOW shall not exceed the amounts actually paid by Client in the thirty (30) days before the claim. In no event is Designer liable for lost profits, data, stall revenue, or reputational harm, even if advised. Client shall indemnify Designer for any third-party claim arising from Client content or from use of the site. Claims not filed within sixty (60) days of launch are waived.',
        risk: 'warn',
      },
    ],
  },
];

export function getDocTemplate(id: string): PaperDoc | undefined {
  return DOCS.find((d) => d.id === id);
}

export function listDocSummaries() {
  return DOCS.map((d) => ({
    id: d.id,
    title: d.title,
    kind: d.kind,
    fileNo: d.fileNo,
    clauses: d.clauses.length,
  }));
}
