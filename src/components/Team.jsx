function Team() {
    const members = [
        { id: 1, name: 'Walter White', role: 'Chief Executive Officer', image: './assets/team-1.jpg', description: 'Walter brings ideas to life through thoughtful brand stories and creative strategy.' },
        { id: 2, name: 'Sarah Johnson', role: 'Product Manager', image: './assets/team-2.jpg', description: 'Sarah turns simple concepts into expressive, practical visual designs.' },
        { id: 3, name: 'William Anderson', role: 'CTO', image: './assets/team-3.jpg', description: 'William builds accessible, responsive digital experiences with care.' }
    ]

    return (
        <section id="team" className="section team">
            <div className="container">
                <div className="section-heading">
                    <h2>Team Members</h2>
                    <p>Different perspectives, one shared creative vision.</p>
                </div>
                <div className="team-grid">
                    {members.map(function (member) {
                        return (
                            <article className="team-card" key={member.id}>
                                <img src={member.image} alt={member.name} />
                                <div className="team-details">
                                    <h3>{member.name}</h3>
                                    <p className="team-role">{member.role}</p>
                                    <p>{member.description}</p>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}

export default Team
