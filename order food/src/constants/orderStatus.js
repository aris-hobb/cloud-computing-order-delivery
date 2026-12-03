export const ORDER_STATUS = {
    PREPARING: 'Sedang Disiapkan',
    DELIVERING: 'Diantar',
    DONE: 'Selesai',
};

export const STATUS_LIST = Object.values(ORDER_STATUS);
export const STATUS_STYLE = {
    [ORDER_STATUS.PREPARING]: 'bg-amber-500/20 text-amber-400 border border-amber-500/40',
    [ORDER_STATUS.DELIVERING]: 'bg-sky-500/20 text-sky-400 border border-sky-500/40',
    [ORDER_STATUS.DONE]: 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40',
};