function StatCard({
    title,
    value,
    icon: Icon,
    color,
    background,
    description
}) {

    return (
        <div className="stat-card">

            <div
                className="stat-icon"
                style={{
                    color: color,
                    backgroundColor: background
                }}
            >
                <Icon size={23} />
            </div>

            <div className="stat-content">

                <p className="stat-title">
                    {title}
                </p>

                <h2 className="stat-value">
                    {value}
                </h2>

                <p className="stat-description">
                    {description}
                </p>

            </div>

        </div>
    );
}

export default StatCard;