export const rupiah = (n) => 'Rp ' + Number(n).toLocaleString('id-ID');

export const formatBytes = (n) =>
    n >= 1048576 ? (n / 1048576).toFixed(1) + ' MB' : Math.ceil(n / 1024) + ' KB';