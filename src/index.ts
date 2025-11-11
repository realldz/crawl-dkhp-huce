import axios from 'axios';
import * as cheerio from 'cheerio';

const URL = 'https://sinhvien.huce.edu.vn/SinhVienDangKy/MonHocPhanChoDangKy';

// Thay thế bằng cookie của bạn
const COOKIE = process.env.COOKIE;

interface RequestParams {
    IDDotDangKy: number;
    IDLoaiDangKy: number;
}

interface Course {
    id: string;
    maMh: string;
    maHocPhanDuocHoc: string[];
    stt: number;
    maHocPhan: string;
    tenMonHoc: string;
    diemTongKet: number | null;
    soTinChi: number;
    batBuoc: boolean;
    dieuKien: string;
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

function parseHtml(html: string): Course[] {
    const $ = cheerio.load(html);
    const courses: Course[] = [];

    $('table#dkHocPhan tbody tr').each((_, el) => {
        const row = $(el);
        const columns = row.find('td');

        const diemTongKetText = $(columns[4]).text().trim().replace(',', '.');

        const course: Course = {
            id: row.data('id')?.toString() || '',
            maMh: row.data('mamh')?.toString() || '',
            maHocPhanDuocHoc: (row.data('mahpduochoc')?.toString() || '').split(','),
            stt: parseInt($(columns[1]).text().trim(), 10),
            maHocPhan: $(columns[2]).text().trim(),
            tenMonHoc: $(columns[3]).text().trim(),
            diemTongKet: diemTongKetText ? parseFloat(diemTongKetText) : null,
            soTinChi: parseInt($(columns[5]).text().trim(), 10),
            batBuoc: $(columns[6]).find('div.check').length > 0,
            dieuKien: $(columns[7]).text().trim(),
        };

        courses.push(course);
    });

    return courses;
}

async function main() {
    const params: RequestParams = {
        IDDotDangKy: 299,
        IDLoaiDangKy: 3,
    };

    try {
        const html = await crawlData(params);
        const courses = parseHtml(html);
        console.log(JSON.stringify(courses, null, 2));
    } catch (error) {
        console.error('Đã có lỗi xảy ra trong quá trình thực thi:', error);
    }
}

main();