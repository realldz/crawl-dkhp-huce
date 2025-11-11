export interface EnrollRequestParams {
    IDDotDangKy: number;
    IDLoaiDangKy: number;
    GuidIDLopHocPhan: string;
    IDNhomThucHanh: number | null;
}

export interface EnrollResponse {
    Code: string,
    Message: string,
    ExceptionMessage: string
}