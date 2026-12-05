export const NCB_BANK_DETAILS = {
    bank: 'National Commercial Bank (NCB)',
    accountName: 'KCLH Full Business Solutions Limited',
    currency: 'JMD $',
    accountNumber: '331084360',
    accountType: 'Current Account / Chequing',
    branch: 'Manor Park (Constant Spring)',
    proofEmail: 'kchristie@kclhjamaica.com',
} as const;

export const NCB_FULL_COPY_TEXT = [
    `Bank: ${NCB_BANK_DETAILS.bank}`,
    `Account Name: ${NCB_BANK_DETAILS.accountName}`,
    `Currency: ${NCB_BANK_DETAILS.currency}`,
    `Account #: ${NCB_BANK_DETAILS.accountNumber} (${NCB_BANK_DETAILS.accountType})`,
    `Branch: ${NCB_BANK_DETAILS.branch}`,
].join('\n');

export function buildProofEmailLinks(edition = 'Hardcover') {
    const to = NCB_BANK_DETAILS.proofEmail;
    const subject = `Proof of Payment — Anchored in Grit, Rooted in Grace (${edition})`;
    const body = [
        'Hello,',
        '',
        `Please find attached my proof of payment for Anchored in Grit, Rooted in Grace (${edition}).`,
        '',
        'Full Name:',
        'Phone Number:',
        'Delivery / Pickup Details:',
    ].join('\n');

    const encTo = encodeURIComponent(to);
    const encSub = encodeURIComponent(subject);
    const encBody = encodeURIComponent(body);

    return {
        mailto: `mailto:${to}?subject=${encSub}&body=${encBody}`,
        gmail: `https://mail.google.com/mail/?view=cm&fs=1&to=${encTo}&su=${encSub}&body=${encBody}`,
        outlook: `https://outlook.live.com/mail/0/deeplink/compose?to=${encTo}&subject=${encSub}&body=${encBody}`,
        yahoo: `https://compose.mail.yahoo.com/?to=${encTo}&subj=${encSub}&body=${encBody}`,
    };
}

const OPEN_PREORDER_EVENT = 'open-preorder-modal';

export function openPreOrderModal(format?: string) {
    window.dispatchEvent(
        new CustomEvent<{ format?: string }>(OPEN_PREORDER_EVENT, {
            detail: { format },
        })
    );
}

export { OPEN_PREORDER_EVENT };