export type Role = "USER" | "ADMIN";

export type UserDto = {
    id: string;
    email: string;
    role: Role;
};

export type LoginRequestDto = {
    email: string;
    password: string;
};

export type LoginResponseDto = {
    user: UserDto;
    accessToken: string;
    refreshToken: string;
};

export type RefreshResponseDto = {
    accessToken: string;
    refreshToken: string;
};