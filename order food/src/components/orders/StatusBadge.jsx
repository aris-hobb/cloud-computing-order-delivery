import { STATUS_STYLE } from '../../constants/orderStatus';

export default function StatusBadge({ status }) {
    return (
        <span className={`text-xs px-2.5 py-1 rounded-full font-bold ${STATUS_STYLE[status]}`}>
        {status}
        </span>
    );
}