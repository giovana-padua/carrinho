
import styled from "styled-components";
import Button from "./Button";

// Elemento de list item personalizado
const SLi = styled.li`
    margin-bottom: 10px;
    padding: 16px;
    border-radius: 8px;
    background: #f2f2f2;
    display: flex;
    justify-content: space-between;
    align-items: center;
`;

// Elemento bloco (div) com parágrafo personalizado
const SDivInfo = styled.div`
    p {
        font-size: 16px;
        margin-bottom: 2px;
    }
    span {
        font-size: 16px;
        font-weight: bold;
    }
`;

// Elemento bloco (div) de unidades personalizado
const SDivUnits = styled.div`
    width: 86px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    button {
        padding: 5px 10px;
        border: 1px solid #ffffff;
        border-radius: 5px;
        cursor: pointer;
    }
`;

// Elemento seção (section)
const SSection = styled.section`
    padding: 20px;
    display: grid;
    grid-template-columns: 1fr;
    grid-template-rows: 1fr 50px;
    gap: 20px;
`;

// Elemento lista (ul)
const SUl = styled.ul`
    list-style-type: none;
`;


// Componente Produto do Carrinho
function CartProduct({ product, onChange, isLoading }) {
    return (
        <SLi>
            <SDivInfo>
                <p>{product.name}</p>
                <span>R$ {product.price}</span>
            </SDivInfo>
            <SDivUnits>
                <button disabled={isLoading}
                    onClick={() => onChange(product, -1)}
                >-</button>

                <p>{product.units}</p>

                <button disabled={isLoading}
                    onClick={() => onChange(product, +1)}
                >+</button>
            </SDivUnits>
        </SLi>
    );
}

// Componente Carrinho
function Cart({ products, onChange, onClick, isLoading = false }) {
    return (
        <SSection>
            <SUl>
                {products.map((prod) => (
                    <CartProduct key={prod.id}
                        product={prod}
                        onChange={onChange}
                        isLoading={isLoading}/>
                ))}
            </SUl>
        </SSection>
    );
}

export default Cart;
