import axiosClient from "../config/axios"
import htmlParser from "../helpers/htmlParser";
import { Class, PendingClassRequestParams } from "../types/class";
import { Course, RequestParams } from "../types/course";
import { EnrollRequestParams, EnrollResponse } from "../types/enroll";

const SubjectsAwaitingRegistration = async (params: RequestParams): Promise<Course[]> => {
    const form = new URLSearchParams();
    form.append('param[IDDotDangKy]', params.IDDotDangKy.toString());
    form.append('param[IDLoaiDangKy]', params.IDLoaiDangKy.toString());

    const html: string = await axiosClient.post('SinhVienDangKy/MonHocPhanChoDangKy', form);
    const courses = htmlParser.SubjectsAwaitingRegistrationParse(html);
    return courses;
}

const PendingRegistrationClass = async (params: PendingClassRequestParams): Promise<Class[]> => {
    const form = new URLSearchParams();
    form.append('param[IDDotDangKy]', params.IDDotDangKy.toString());
    form.append('param[MaMonHoc]', params.MaMonHoc.toString());
    form.append('param[DSHocPhanDuocHoc]', params.DSHocPhanDuocHoc.toString());
    form.append('param[IsLHPKhongTrungLich]', params.IsLHPKhongTrungLich.toString());
    form.append('param[LoaiDKHP]', params.LoaiDKHP.toString());

    const html: string = await axiosClient.post('SinhVienDangKy/LopHocPhanChoDangKy', form);
    const classes = htmlParser.PendingClassParse(html);
    return classes;
}

const Enroll = async (params: EnrollRequestParams): Promise<EnrollResponse> => {
    const form = new URLSearchParams();
    form.append('param[IDDotDangKy]', params.IDDotDangKy.toString());
    form.append('param[IDLoaiDangKy]', params.IDLoaiDangKy.toString());
    form.append('param[GuidIDLopHocPhan]', params.GuidIDLopHocPhan);
    form.append('param[IDNhomThucHanh]', params.IDNhomThucHanh?.toString() || '');

    const response: EnrollResponse = (await axiosClient.post('dang-ky-hoc-phan.html', form));
    return response;
}
export default {
    SubjectsAwaitingRegistration,
    PendingRegistrationClass,
    Enroll
};