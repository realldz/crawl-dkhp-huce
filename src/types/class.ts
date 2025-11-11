export interface PendingClassRequestParams {
    IDDotDangKy: number;
    MaMonHoc: number;
    DSHocPhanDuocHoc: number;
    IsLHPKhongTrungLich: boolean;
    LoaiDKHP: number;
}

export interface Class {
    guid: string;
    name: string;
    status: string;
    id: string;
    registered: number;
    max: number;
}
