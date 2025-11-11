import { Course } from "../types/course";
import * as cheerio from 'cheerio';
import { Class } from "../types/class";

const SubjectsAwaitingRegistrationParse = function (html: string): Course[] {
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

const PendingClassParse = (html: string): Class[] => {
    const $ = cheerio.load(html);
    const classes: Class[] = [];

    $('#table_lhpchodangky tbody tr').each((_, el) => {
        const row = $(el);
        const columns = row.find('td');
        const infoCell = $(columns[1]);

        const name = infoCell.find('.name').text().trim();
        const status = infoCell.find('.cl-red').text().trim();

        // Find the 'Mã học phần' span and get the text from the next sibling node
        const maHocPhanSpan = infoCell.find('span[lang="dkhp-malhp"]');
        let id = '';
        if (maHocPhanSpan.length > 0) {
            const idNode = maHocPhanSpan.get(0)?.nextSibling;
            if (idNode && idNode.type === 'text') {
                id = idNode.nodeValue.trim().replace(':', '').trim();
            }
        }

        const registeredText = $(columns[2]).text().trim();
        const [registered, max] = registeredText.split('/').map(s => parseInt(s.trim(), 10));

        const classInfo: Class = {
            guid: row.data('guidlhp')?.toString() || '',
            name,
            status,
            id,
            registered,
            max,
        };

        classes.push(classInfo);
    });

    return classes;
};


export default {
    SubjectsAwaitingRegistrationParse,
    PendingClassParse
}