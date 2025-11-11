import axios from 'axios';
import * as cheerio from 'cheerio';

const URL = 'https://sinhvien.huce.edu.vn/SinhVienDangKy/MonHocPhanChoDangKy';

// Thay thế bằng cookie của bạn
const COOKIE = 'ASP.NET_xxxxxxx';

interface RequestParams {
    IDDotDangKy: number;
    IDLoaiDangKy: number;
}

async function crawlData(params: RequestParams): Promise<string> {
    const headers = {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'Cookie': COOKIE,
    };

    const data = `param[IDDotDangKy]=${params.IDDotDangKy}&param[IDLoaiDangKy]=${params.IDLoaiDangKy}`;

    try {
        const response = await axios.post(URL, data, { headers });
        return response.data;
    } catch (error) {
        console.error('Lỗi khi cào dữ liệu:', error);
        throw error;
    }
}

function parseHtml(html: string) {
    const $ = cheerio.load(html);
    // Logic để parse HTML sẽ được thêm ở đây
    // Ví dụ: lấy tiêu đề trang
    console.log('Tiêu đề trang:', $('title').text());
}

async function main() {
    const params: RequestParams = {
        IDDotDangKy: 299,
        IDLoaiDangKy: 3,
    };

    try {
        const html = await crawlData(params);
        parseHtml(html);
    } catch (error) {
        console.error('Đã có lỗi xảy ra trong quá trình thực thi:', error);
    }
}

main();