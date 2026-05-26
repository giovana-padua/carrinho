
import styled from "styled-components";

// Elemento botão personalizado
const SButton = styled.button`
    cursor: pointer;
    padding: 18px 8px;
    width: 100%;
    color: #FFF;
    background-color: #000;
    font-size: 18px;
    border: 0;
    border-radius: 8px;
`;

/**
* Componente de botão
* @param {HTMLCollection} children Elementos internos
* @param {Function} onClick Função ao clicar
* @param {Boolean} isLoading Status de loading
*/

function Button({ children, onClick, isLoading = false }) {
    return (
        <SButton onClick={onClick} disabled={isLoading}>
            {isLoading ? "Carregando..." : children}
        </SButton>
    )
}

export default Button;
