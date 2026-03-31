import { useState } from "react";

export default function Avatar({ url = "https://picsum.photos/100" }) {
    const [isEditingImg, setIsEditingImg] = useState(false);
    const [avatarURL, setAvatarURL] = useState(url);

    function handleEditImg() {
        setIsEditingImg((editing) => !editing);
    }

    function handleChange(event) {
        setAvatarURL(event.target.value);
    }

    return (
        <div>
            <img src={avatarURL} alt="Logo genérico" />

            {isEditingImg && (
                <input
                    type="text"
                    value={avatarURL}
                    onChange={handleChange}
                    placeholder="Ingresá la URL del logo"
                />
            )}

            <button onClick={handleEditImg}>
                {isEditingImg ? 'Save logo' : 'Edit logo'}
            </button>
        </div>
    );
}