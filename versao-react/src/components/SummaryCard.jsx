function SummaryCard({ label, count, status, active, onClick }) {
    return (
        <button
            type="button"
            className={`summary-card ${status} ${active ? "active" : ""}`}
            aria-pressed={active}
            onClick={onClick}
        >
            <span className="summary-label">{label}</span>
            <span>{count}</span>
        </button>
    );
}

export default SummaryCard;