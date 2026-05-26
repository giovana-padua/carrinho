
import styled from "styled-components";

// Elemento bloco (div)
const SDiv = styled.div`
    height: 260px;
    padding: 10px;
    border-radius: 10px;
    background: #f2f2f2;
    cursor: pointer;
    img {
        width: 100%;
        height: 140px;
        border-radius: 5px;
    }
`;

// Elemento bloco (div) com parágrafo personalizado
const SDivInfo = styled.div`
    padding: 15px;
    p {
        font-size: 15px;
    }
    span {
        font-size: 20px;
        font-weight: bold;
    }
`;

// Elemento seção
const SSection = styled.section`
    overflow: auto;
    padding: 20px;
    display: grid;
    grid-template-columns:
    repeat(auto-fit,
    minmax(200px, 1fr));
    grid-auto-rows: 230px;
    gap: 20px;
`;

/**
* Componente para listagem de produto
* @param {Object} product Produto para listagem
* @param {Function} onClick Função de seleção
*/

// Produto
function Product({ product, onClick }) {
    return (
        <SDiv onClick={() => onClick(product)} >
            <img src={product.image} alt={product.name} />
            <SDivInfo>
                <p>{product.name}</p>
                <span>R$ {product.price}</span>
            </SDivInfo>
        </SDiv>
    );
}

/**
* Componente para listagem de produtos
* @param {Object[]} products
* @param {Function} onClick Função de seleção
*/

// Produtos
function Products({ products, onClick, isLoading = false }) {
    return (
        <SSection>
            { 
            /* 1a condição */
            isLoading ? "Carregando..." : products.length > 0 
            
            /* 2a condição */
            ? products.map((prod) => (
                <Product key={prod.id} product={prod} onClick={onClick}/> 
            ))
            : "Nenhum produto encontrado!"
            }
        </SSection>
    );
}

export default Products;
