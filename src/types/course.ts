export interface RequestParams {
    IDDotDangKy: number;
    IDLoaiDangKy: number;
}

export interface Course {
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
