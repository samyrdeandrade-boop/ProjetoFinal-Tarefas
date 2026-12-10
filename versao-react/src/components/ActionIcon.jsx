function ActionIcon({ type }) {

    const icons = {
        edit: (
            <>
                <path d="m16 3 5 5L8 21H3v-5L16 3Z" />
                <path d="m13 6 5 5" />
            </>
        ),

        delete: (
            <>
                <path d="M3 6h18M9 6V3h6v3" />
                <path d="M5 6l1 15h12l1-15" />
                <path d="M10 10v7M14 10v7" />
            </>
        ),

        move: (
            <>
                <path d="M3 7h18l-4-4M21 7l-4 4" />
                <path d="M21 17H3l4-4M3 17l4 4" />
            </>
        )
    };

    return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
            {icons[type]}
        </svg>
    );
}

export default ActionIcon;