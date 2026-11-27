import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import type { PostFormAction, PostFormState } from '@/kieu-du-lieu';
import PostForm from './bieu-mau-dang-tin';

const emptyState: PostFormState = { errors: {}, values: {} };

async function fillValidForm() {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText('Tiêu đề'), 'Mất tai nghe không dây');
  await user.selectOptions(screen.getByLabelText('Loại tin'), 'Thất lạc');
  await user.selectOptions(screen.getByLabelText('Danh mục'), 'Khác');
  await user.selectOptions(screen.getByLabelText('Địa điểm'), 'Thư viện');
  await user.type(screen.getByLabelText('Ngày'), '2020-01-01');
  await user.type(screen.getByLabelText('Mô tả'), 'Tai nghe màu đen để quên trong thư viện.');
  await user.selectOptions(screen.getByLabelText('Loại liên hệ'), 'Email');
  await user.type(screen.getByLabelText('Thông tin liên hệ'), 'an@ptit.edu.vn');
  return user;
}

describe('Biểu mẫu đăng tin', () => {
  it('mặc định loại liên hệ là Zalo', () => {
    render(<PostForm action={vi.fn<PostFormAction>().mockResolvedValue(emptyState)} />);
    expect(screen.getByLabelText('Loại liên hệ')).toHaveValue('Zalo');
  });

  it('lỗi trả về từ action hiện ngay dưới đúng trường và giữ dữ liệu', async () => {
    const action = vi.fn<PostFormAction>().mockResolvedValue({ errors: { title: 'Tiêu đề tối thiểu 5 ký tự' }, values: { title: 'abc', contactType: 'Email' } });
    render(<PostForm action={action} />);
    await userEvent.click(screen.getByRole('button', { name: 'Đăng tin' }));
    await screen.findByRole('alert');
    const input = await screen.findByLabelText('Tiêu đề');
    expect(input).toHaveValue('abc');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Tiêu đề tối thiểu 5 ký tự');
    expect(within(input.parentElement!).getByRole('alert')).toHaveTextContent('Tiêu đề tối thiểu 5 ký tự');
    expect(screen.getByLabelText('Loại liên hệ')).toHaveValue('Email');
  });

  it('điền hợp lệ gọi action một lần với FormData đúng loại tin và liên hệ', async () => {
    const action = vi.fn<PostFormAction>().mockResolvedValue(emptyState);
    render(<PostForm action={action} />);
    const user = await fillValidForm();
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));
    expect(action).toHaveBeenCalledTimes(1);
    const formData = action.mock.calls[0][1];
    expect(formData.get('kind')).toBe('Thất lạc');
    expect(formData.get('contactType')).toBe('Email');
    expect(formData.get('contact')).toBe('an@ptit.edu.vn');
    expect(formData.get('date')).toBe('2020-01-01');
  });

  it('thông báo không có quyền hiện ra và giữ tiêu đề đã nhập', async () => {
    const action = vi.fn<PostFormAction>().mockImplementation(async (_prev, formData) => ({ errors: {}, message: 'Không có quyền', values: { title: String(formData.get('title')) } }));
    render(<PostForm action={action} />);
    const user = userEvent.setup();
    await user.type(screen.getByLabelText('Tiêu đề'), 'Mất tai nghe không dây');
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Không có quyền');
    expect(screen.getByLabelText('Tiêu đề')).toHaveValue('Mất tai nghe không dây');
  });

  it('gửi thành công hiển thị thông báo và xóa trắng biểu mẫu', async () => {
    const action = vi.fn<PostFormAction>().mockResolvedValue({ ...emptyState, message: 'Đã gửi tin, chờ kiểm duyệt', ok: true });
    render(<PostForm action={action} />);
    const user = await fillValidForm();
    await user.click(screen.getByRole('button', { name: 'Đăng tin' }));
    expect(await screen.findByRole('status')).toHaveTextContent('Đã gửi tin, chờ kiểm duyệt');
    expect(screen.getByLabelText('Tiêu đề')).toHaveValue('');
    expect(screen.getByLabelText('Loại liên hệ')).toHaveValue('Zalo');
  });

  it('khóa nút gửi khi action chưa hoàn tất', async () => {
    let finish!: (state: PostFormState) => void;
    const action = vi.fn<PostFormAction>().mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
    render(<PostForm action={action} />);
    await userEvent.click(screen.getByRole('button', { name: 'Đăng tin' }));
    expect(screen.getByRole('button', { name: 'Đang gửi...' })).toBeDisabled();
    await act(async () => finish(emptyState));
    expect(screen.getByRole('button', { name: 'Đăng tin' })).toBeEnabled();
  });
});
