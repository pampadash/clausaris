declare module 'pdfmake/build/pdfmake.js' { const pdfMake:{addVirtualFileSystem:(vfs:Record<string,string>)=>void;createPdf:(definition:unknown)=>{download:(name:string)=>Promise<void>}};export default pdfMake; }
declare module 'pdfmake/build/vfs_fonts.js' { const vfs:Record<string,string>;export default vfs; }
declare module '*.css';
declare module '@fontsource-variable/inter';
