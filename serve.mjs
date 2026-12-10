#!/usr/bin/env node
/**
 * 本地沙盒静态服务器（零依赖）
 * 用法：node serve.mjs [端口]
 * 默认 http://127.0.0.1:4173
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.argv[2] || process.env.PORT || 4173);

const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript; charset=utf-8',
    '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.webmanifest': 'application/manifest+json; charset=utf-8',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8',
    '.woff2': 'font/woff2',
    '.mp3': 'audio/mpeg'
};

const server = http.createServer((req, res) => {
    const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
    let target = path.join(ROOT, urlPath);
    if (!target.startsWith(ROOT)) {
        res.writeHead(403).end('Forbidden');
        return;
    }
    if (urlPath.endsWith('/')) target = path.join(target, 'index.html');
    fs.stat(target, (err, stat) => {
        if (!err && stat.isDirectory()) target = path.join(target, 'index.html');
        fs.readFile(target, (err2, data) => {
            if (err2) {
                res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('404 Not Found: ' + urlPath);
                return;
            }
            res.writeHead(200, {
                'Content-Type': MIME[path.extname(target).toLowerCase()] || 'application/octet-stream',
                'Cache-Control': 'no-store'
            });
            res.end(data);
        });
    });
});

server.listen(PORT, '127.0.0.1', () => {
    console.log('');
    console.log('  🧪 LiquidHome 本地沙盒已启动');
    console.log('     前台: http://127.0.0.1:' + PORT + '/index.html');
    console.log('     后台: http://127.0.0.1:' + PORT + '/admin/dashboard.html');
    console.log('');
    console.log('  所有数据只存在当前浏览器 localStorage，清缓存或点后台「重置演示数据」即可还原。');
    console.log('  按 Ctrl+C 停止。');
    console.log('');
});
