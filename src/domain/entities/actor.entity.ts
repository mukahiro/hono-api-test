/**
 * アクターのインターフェイス
 */
export interface Actor {
    id: string;
    role: string;
    name: string;
    companyId: string | null;
}