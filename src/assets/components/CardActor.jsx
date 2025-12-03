
function CardActor({ actor }) {
    return (
        <div className="col-12 col-md-4 col-lg-4 mb-4">
            <div className="card h-100 text-center">
                <div className="d-flex justify-content-center mt-3">
                    <img src={actor.image} alt={actor.name} className="img-fluid"
                        style={{ height: "300px", objectFit: "cover", width: "auto" }} />
                </div>
                <div className="card-body d-flex flex-column">
                    <h2 className="card-title">{actor.name}</h2>
                    <p className="card-text text-warning fs-4">Data di Nascita: {actor.birth_year}</p>
                    <p className="card-text text-warning fs-4">Data di Morte: {actor.death_year}</p>
                    <p className="card-text text-primary fs-5">Nazionalità: {actor.nationality}</p>
                    <p className="card-text text-danger-emphasis fs-5">Biogragfia :{actor.biography}</p>
                    <p className="card-text mt-auto text-danger-emphasis fs-5">Riconoscimenti:{actor.known_for}</p>
                </div>

            </div>

        </div>
    )
}

export default CardActor