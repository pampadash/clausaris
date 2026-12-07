import {documentDefinition} from './document.ts';
import type {Issued} from './model.ts';
export async function downloadPdf(record:Issued){
 const [{default:pdfMake},{default:vfs}]=await Promise.all([import('pdfmake/build/pdfmake.js'),import('pdfmake/build/vfs_fonts.js')]);
 pdfMake.addVirtualFileSystem(vfs);await pdfMake.createPdf(documentDefinition(record)).download(`CLAUSARIS-${record.id}-R${String(record.revision).padStart(2,'0')}.pdf`);
}
