export const NCB_BANK_DETAILS = {
    bank: 'National Commercial Bank (NCB)',
    accountName: 'KCLH Full Business Solutions Limited',
    currency: 'JMD $',
    accountNumber: '331084360',
    accountType: 'Current Account / Chequing',
    branch: 'Manor Park (Constant Spring)',
} as const;

export const NCB_FULL_COPY_TEXT = [
    `Bank: ${NCB_BANK_DETAILS.bank}`,
    `Account Name: ${NCB_BANK_DETAILS.accountName}`,
    `Currency: ${NCB_BANK_DETAILS.currency}`,
    `Account #: ${NCB_BANK_DETAILS.accountNumber} (${NCB_BANK_DETAILS.accountType})`,
    `Branch: ${NCB_BANK_DETAILS.branch}`,
].join('\n');

const OPEN_PREORDER_EVENT = 'open-preorder-modal';

export function openPreOrderModal(format?: string) {
    window.dispatchEvent(
        new CustomEvent<{ format?: string }>(OPEN_PREORDER_EVENT, {
            detail: { format },
        })
    );
}

export { OPEN_PREORDER_EVENT };