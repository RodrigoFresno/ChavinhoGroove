const http=require('http'),fs=require('fs'),path=require('path'),cp=require('child_process');
const root=__dirname;let port=8765;const mime={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.webmanifest':'application/manifest+json','.png':'image/png','.jpg':'image/jpeg','.mp3':'audio/mpeg'};
const server=http.createServer((req,res)=>{
 let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(pathname==='/')pathname='/index.html';
 const file=path.resolve(root,'.'+pathname);if(!file.startsWith(root+path.sep)){res.writeHead(403);return res.end('Forbidden')}
 fs.stat(file,(err,st)=>{if(err||!st.isFile()){res.writeHead(404);return res.end('Not found')}
 const type=mime[path.extname(file)]||'application/octet-stream',range=req.headers.range;
 if(range&&path.extname(file)==='.mp3'){const m=/bytes=(\d*)-(\d*)/.exec(range);if(m){let start=m[1]?Number(m[1]):0,end=m[2]?Math.min(Number(m[2]),st.size-1):st.size-1;if(start>=st.size){res.writeHead(416,{'Content-Range':`bytes */${st.size}`});return res.end()}res.writeHead(206,{'Content-Type':type,'Content-Range':`bytes ${start}-${end}/${st.size}`,'Accept-Ranges':'bytes','Content-Length':end-start+1});return fs.createReadStream(file,{start,end}).pipe(res)}}
 res.writeHead(200,{'Content-Type':type,'Content-Length':st.size,'Accept-Ranges':'bytes','Cache-Control':'no-cache'});fs.createReadStream(file).pipe(res);
 });
});
server.on('error',err=>{if(err.code==='EADDRINUSE'&&port<8775){port++;server.listen(port,'127.0.0.1');}else{console.error(err);process.exit(1);}});server.listen(port,'127.0.0.1',()=>{const url=`http://localhost:${port}`;console.log('Chavinho Groove aberto em '+url+' — feche esta janela para encerrar.');if(process.platform==='win32')cp.exec(`start "" "${url}"`);else if(process.platform==='darwin')cp.exec(`open "${url}"`);else cp.exec(`xdg-open "${url}"`);});
