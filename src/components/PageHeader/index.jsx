import React from "react";
import ButtonAdd from "../ButtonAdd";
import { Container } from './style';

function csvCell(value) {
    if (value == null) return '';
    const text = typeof value === 'object' ? JSON.stringify(value) : String(value);
    const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text;
    if (/[",\n\r]/.test(safe)) {
        return `"${safe.replace(/"/g, '""')}"`;
    }
    return safe;
}

export default function PageHeader({ adicionar, exportar, onClick, exportFilename = 'export', dataset = [] }) {

    const exportToCsv = () => {
        if (!Array.isArray(dataset) || dataset.length === 0) return;

        const headers = Object.keys(dataset[0]);
        const lines = [
            headers.map(csvCell).join(','),
            ...dataset.map((row) => headers.map((key) => csvCell(row?.[key])).join(',')),
        ];
        const blob = new Blob([`\uFEFF${lines.join('\r\n')}`], { type: 'text/csv;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        const dateNow = new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-');
        const filename = String(exportFilename).replace(/[^\w.-]+/g, '_') || 'export';

        link.href = url;
        link.download = `${filename}_${dateNow}.csv`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);
    }

    return (
        <Container>
            <ButtonAdd
                adicionar={adicionar}
                exportar={exportar}
                onClick={onClick}
                btnExport={exportToCsv}
            />
        </Container>
    )
}
