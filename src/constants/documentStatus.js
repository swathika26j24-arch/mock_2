export const DOCUMENT_STATUS = {
  PREPARED: 'prepared',
  PENDING: 'pending',
  NOT_APPLICABLE: 'not-applicable',
};

export const DOCUMENT_STATUS_VALUES = [
  DOCUMENT_STATUS.PREPARED,
  DOCUMENT_STATUS.PENDING,
  DOCUMENT_STATUS.NOT_APPLICABLE,
];

export function summarizeDocumentStatuses(documents, statusMap = {}) {
  const docs = Array.isArray(documents) ? documents : [];
  let prepared = 0;
  let pending = 0;
  let notApplicable = 0;

  for (const doc of docs) {
    const status = statusMap[doc.id] || DOCUMENT_STATUS.PENDING;
    if (status === DOCUMENT_STATUS.PREPARED) {
      prepared += 1;
    } else if (status === DOCUMENT_STATUS.NOT_APPLICABLE) {
      notApplicable += 1;
    } else {
      pending += 1;
    }
  }

  return {
    total: docs.length,
    prepared,
    pending,
    notApplicable,
    applicable: docs.length - notApplicable,
  };
}
