import prisma from '../config/prisma.js';
import {
  buildReportPayload,
  formatReportAsCsv,
  formatReportAsMarkdown,
  formatReportAsPdfBuffer,
} from '../services/reportService.js';

function parseBoolParam(val, defaultVal = true) {
  if (val === undefined) return defaultVal;
  if (typeof val === 'boolean') return val;
  return String(val).toLowerCase() !== 'false';
}

async function sendFormattedReport(res, intent, format, options) {
  const report = buildReportPayload(intent, options);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const slug = report.selectedIntent.toLowerCase();

  await prisma.activityHistory.create({
    data: {
      activityType: 'REPORT_GENERATED',
      activityDescription: `Generated ${format.toUpperCase()} report for intent ${report.selectedIntent}`,
    },
  });

  if (format === 'pdf') {
    const pdfBuffer = await formatReportAsPdfBuffer(report);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="webmorph-report-${slug}-${dateStamp}.pdf"`
    );
    return res.send(pdfBuffer);
  }

  if (format === 'json') {
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="webmorph-report-${slug}-${dateStamp}.json"`
    );
    return res.send(JSON.stringify(report, null, 2));
  }

  if (format === 'md' || format === 'markdown') {
    res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
    res.setHeader(
      'Content-Disposition',
      `attachment; filename="webmorph-report-${slug}-${dateStamp}.md"`
    );
    return res.send(formatReportAsMarkdown(report));
  }

  const csv = formatReportAsCsv(report);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader(
    'Content-Disposition',
    `attachment; filename="webmorph-report-${slug}-${dateStamp}.csv"`
  );
  return res.send(csv);
}

export async function downloadReport(req, res, next) {
  try {
    const intent = req.query?.intent || 'PERFORMANCE_REPORT';
    const format = String(req.query?.format || 'csv').toLowerCase();
    const options = {
      summary: parseBoolParam(req.query?.summary, true),
      kpis: parseBoolParam(req.query?.kpis, true),
      domains: parseBoolParam(req.query?.domains, true),
    };
    return await sendFormattedReport(res, intent, format, options);
  } catch (err) {
    next(err);
  }
}

export async function generateReport(req, res, next) {
  try {
    const intent = req.body?.intent || 'PERFORMANCE_REPORT';
    const format = String(req.body?.format || 'json').toLowerCase();
    const options = {
      summary: parseBoolParam(req.body?.options?.summary, true),
      kpis: parseBoolParam(req.body?.options?.kpis, true),
      domains: parseBoolParam(req.body?.options?.domains, true),
    };

    if (format === 'csv' || format === 'pdf' || format === 'md' || format === 'markdown') {
      return await sendFormattedReport(res, intent, format, options);
    }

    const report = buildReportPayload(intent, options);
    await prisma.activityHistory.create({
      data: {
        activityType: 'REPORT_GENERATED',
        activityDescription: `Generated JSON report preview for intent ${report.selectedIntent}`,
      },
    });
    return res.json({ success: true, report });
  } catch (err) {
    next(err);
  }
}
