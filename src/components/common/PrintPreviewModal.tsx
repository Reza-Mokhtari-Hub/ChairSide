import React from 'react';
import { Download, FileText, Printer } from 'lucide-react';
import { Translations } from '../../i18n/translations';
import {
  downloadPrintableHtmlDocument,
  PrintableDocument,
} from '../../utils/exportService';
import { Modal } from './Modal';

interface PrintSheetContentProps {
  document: PrintableDocument;
}

const PrintSheetContent: React.FC<PrintSheetContentProps> = ({ document }) => {
  const dir = document.language === 'fa' ? 'rtl' : 'ltr';
  return (
    <div
      dir={dir}
      lang={document.language}
      className="space-y-5 text-slate-900"
    >
      <header className="border-b border-slate-300 pb-3">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-teal-700">
          Chairside · {document.language === 'fa' ? 'خروجی بالینی آفلاین' : 'Offline Clinical Export'}
        </div>
        <h1 className="mt-1 text-xl font-bold text-[#0F2942]">{document.title}</h1>
        {document.subtitle && (
          <p dir="ltr" className="mt-0.5 rtl:text-right ltr:text-left text-xs font-medium text-slate-600">
            {document.subtitle}
          </p>
        )}
        <p className="mt-1.5 text-xs text-teal-800">{document.metadataLine}</p>
      </header>

      {document.disclaimer && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950">
          {document.disclaimer}
        </div>
      )}

      {document.sections.map((section, secIdx) => (
        <section key={`${section.heading}-${secIdx}`} className="break-inside-avoid space-y-2">
          <h2 className="border-b border-slate-200 pb-1 text-sm font-bold text-[#0F2942]">
            {section.heading}
          </h2>
          {section.blocks.map((block, blkIdx) => {
            if (block.type === 'paragraph' && block.text) {
              return (
                <p
                  key={blkIdx}
                  className="whitespace-pre-line text-xs leading-relaxed text-slate-700"
                >
                  {block.text}
                </p>
              );
            }
            if (block.type === 'list' && block.items) {
              return (
                <ul key={blkIdx} className="space-y-1.5 text-xs leading-relaxed text-slate-800">
                  {block.items.map((item, itemIdx) => (
                    <li key={itemIdx} className="border-b border-dashed border-slate-100 pb-1.5">
                      <span className={item.critical ? 'font-bold text-rose-800' : 'font-semibold'}>
                        {item.text}
                      </span>
                      {item.detail && (
                        <p className="mt-0.5 whitespace-pre-line text-slate-600">{item.detail}</p>
                      )}
                    </li>
                  ))}
                </ul>
              );
            }
            if (block.type === 'checklist' && block.items) {
              return (
                <ul key={blkIdx} className="space-y-1.5 text-xs leading-relaxed text-slate-800">
                  {block.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className={`flex items-start gap-2 border-b border-dashed border-slate-100 pb-1.5 ${
                        item.checked ? 'text-teal-800' : ''
                      }`}
                    >
                      <span className="mt-0.5 text-sm font-bold leading-none" aria-hidden="true">
                        {item.checked ? '☑' : '☐'}
                      </span>
                      <div className="min-w-0 flex-1">
                        <span className={item.critical ? 'font-semibold' : ''}>{item.text}</span>
                        {item.detail && (
                          <div className="mt-0.5 text-[11px] text-slate-500">{item.detail}</div>
                        )}
                      </div>
                    </li>
                  ))}
                </ul>
              );
            }
            return null;
          })}
        </section>
      ))}
    </div>
  );
};

interface PrintPreviewModalProps {
  document: PrintableDocument | null;
  t: Translations;
  onClose: () => void;
}

export const PrintPreviewModal: React.FC<PrintPreviewModalProps> = ({
  document: printableDoc,
  t,
  onClose,
}) => {
  return (
    <>
      {printableDoc && (
        <div id="chairside-print-root" aria-hidden="true">
          <PrintSheetContent document={printableDoc} />
        </div>
      )}

      <Modal
        open={printableDoc !== null}
        title={t.exportTools.previewTitle}
        closeLabel={t.close}
        onClose={onClose}
        maxWidthClass="max-w-3xl"
      >
        {printableDoc && (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900/60">
              <div className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-teal-700 dark:text-teal-300" aria-hidden="true" />
                <span>{t.exportTools.pdfHint}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => downloadPrintableHtmlDocument(printableDoc)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>{t.exportTools.downloadHtmlFallback}</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-teal-700 px-4 text-xs font-semibold text-white hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>{t.exportTools.printOrSavePdf}</span>
                </button>
              </div>
            </div>

            <div className="max-h-[60vh] overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <PrintSheetContent document={printableDoc} />
            </div>
          </div>
        )}
      </Modal>
    </>
  );
};
