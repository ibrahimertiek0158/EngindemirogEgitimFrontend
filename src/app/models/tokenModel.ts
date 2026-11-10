export interface AccessTokenModel {
    token: string;
    expiration: string;
}

export interface RefreshTokenModel {
    token: string;
    expiryDate: string;
}

export interface TokenModel {
    accessToken: AccessTokenModel;
    refreshToken: RefreshTokenModel;
}

export interface LegacyTokenModel {
    token: string;
    expiration: string;
}

export type LoginTokenModel = TokenModel | LegacyTokenModel;
