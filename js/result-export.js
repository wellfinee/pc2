const WORD_MIME = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';

function resultFilename({ firstName, lastName, groupName }) {
  const name = [firstName, lastName, groupName].map(part => part
    .replace(/[<>:"/\\|?*\p{Cc}]/gu, '_')
    .trim()
    .slice(0, 80)
    .replace(/[.\s\p{Cs}]+$/u, '')).filter(Boolean).join(' ');
  const reserved = /^(?:CON|PRN|AUX|NUL|(?:COM|LPT)[1-9¹²³])\s*(?:\.|$)/iu;
  return (name ? (reserved.test(name) ? '_' + name : name) : 'Результат контрольной') + '.docx';
}

async function createDocument({ rows, practice, submissions, disqualified, finalGrade }) {
  const { Document, HeadingLevel, Packer, Paragraph, Tab, TextRun } = await import('../vendor/docx.js');
  const text = value => String(value).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\p{Cs}\ufffe\uffff]/gu, '');
  const styled = (value, heading) => new Paragraph({ text: value, heading });
  const row = ([label, value]) => new Paragraph({ children: [
    new TextRun({ text: text(label), bold: true }),
    new TextRun(' — ' + text(value)),
  ] });

  const content = [styled('Результат контрольной работы', HeadingLevel.TITLE)];
  if (disqualified) content.push(new Paragraph('Контрольная работа аннулирована.'));
  content.push(...rows.map(row));
  if (practice.length) {
    content.push(styled('Оценки за практику', HeadingLevel.HEADING_1), ...practice.map(row));
  }
  content.push(styled('Итоговая оценка ' + finalGrade, HeadingLevel.HEADING_1));
  if (submissions.length) {
    content.push(new Paragraph({
      text: 'Ответы на практические задания', heading: HeadingLevel.HEADING_1, pageBreakBefore: true,
    }));
    for (const { name, source } of submissions) {
      content.push(styled(text(name), HeadingLevel.HEADING_2));
      if (!source) {
        content.push(new Paragraph('Ответ отсутствует.'));
        continue;
      }
      for (const line of text(source).split(/\r\n|\r|\n/u)) {
        const children = line.split('\t').flatMap((part, index) => index ? [new Tab(), part] : [part]);
        content.push(new Paragraph({ style: 'AnswerCode', children: [new TextRun({ children })] }));
      }
    }
  }

  const file = new Document({
    title: 'Результат контрольной работы',
    styles: {
      default: {
        document: { run: { font: 'Arial', size: 22, color: '000000' }, paragraph: { spacing: { after: 110 } } },
        title: { run: { font: 'Arial', size: 42, bold: true, color: '000000' }, paragraph: { spacing: { after: 320 } } },
        heading1: { run: { font: 'Arial', size: 27, bold: true, color: '000000' }, paragraph: { spacing: { before: 220, after: 120 } } },
        heading2: { run: { font: 'Arial', size: 23, bold: true, color: '000000' }, paragraph: { spacing: { before: 220, after: 120 } } },
      },
      paragraphStyles: [{
        id: 'AnswerCode', name: 'Код ответа', basedOn: 'Normal',
        run: { font: 'Consolas', size: 19, color: '000000' },
        paragraph: { spacing: { before: 0, after: 0, line: 240 } },
      }],
    },
    sections: [{ children: content, properties: { page: { size: { width: 11906, height: 16838 } } } }],
  });
  return Packer.toBlob(file);
}

export async function saveResultDocument(student, result) {
  const filename = resultFilename(student);
  let handle;
  if (typeof window.showSaveFilePicker === 'function') {
    try {
      handle = await window.showSaveFilePicker({
        id: 'school-exam-results',
        suggestedName: filename,
        types: [{ description: 'Документ Word', accept: { [WORD_MIME]: ['.docx'] } }],
      });
    } catch (error) {
      if (error.name === 'AbortError') return 'cancelled';
      // The picker may be unavailable in this browser context. Use a download instead.
    }
  }

  const file = await createDocument(result);
  if (handle) {
    let writer;
    try {
      writer = await handle.createWritable();
      await writer.write(file);
      await writer.close();
      return 'saved';
    } catch {
      await writer?.abort().catch(() => {});
    }
  }

  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.hidden = true;
  document.body.append(link);
  try {
    link.click();
  } finally {
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  }
  return 'download';
}
