import Modal from "./Modal.jsx";

function PreferencesModal({ mode, onModeChange, onClose }) {

    const modes = [
        {
            value: "professional",
            title: "Profissional",
            description: "Mensagens sérias e motivadoras."
        },
        {
            value: "fun",
            title: "Divertido",
            description: "Motivação com criatividade e bom humor."
        },
        {
            value: "silent",
            title: "Não Perturbe",
            description: "Uma experiência mais silenciosa."
        }
    ];

    return (
        <Modal
            onClose={onClose}
            titleId="preferences-title"
        >

            <div className="modal-header">

                <h2 id="preferences-title">Preferências</h2>

                <button
                    type="button"
                    className="modal-close"
                    aria-label="Fechar preferências"
                    onClick={onClose}
                >
                    ×
                </button>

            </div>

            <fieldset className="notification-preferences">

                <legend>Modo de notificações</legend>

                {modes.map(option => (

                    <label
                        key={option.value}
                        className="preference-option"
                    >

                        <input
                            type="radio"
                            name="notification-mode"
                            value={option.value}
                            checked={mode === option.value}
                            onChange={event =>
                                onModeChange(event.target.value)
                            }
                        />

                        <div>
                            <strong>{option.title}</strong>
                            <p>{option.description}</p>
                        </div>

                    </label>

                ))}

            </fieldset>

            {mode === "silent" && (

                <div className="preferences-note" role="status">

                    <strong>
                        Modo Não Perturbe ativado
                    </strong>

                    <p>
                        As mensagens motivacionais foram desativadas.
                        Mensagens de erro, alertas importantes e
                        confirmações de segurança permanecem ativos.
                    </p>

                </div>

            )}

            <div className="modal-actions">

                <button
                    type="button"
                    className="btn-primary"
                    onClick={onClose}
                >
                    Fechar
                </button>

            </div>

        </Modal>
    );
}

export default PreferencesModal;