import React,{useState} from 'react'
import millify from 'millify'
import { Card, Row, Col, Input } from 'antd'
import { Link } from 'react-router-dom'


import { useGetCryptosQuery } from '../../services/cryptoApi'

const Cryptocurrencies = () => {
  const { data: CryptosList, isFetching } = useGetCryptosQuery();
  const [cryptos, setCryptos] = useState(CryptosList?.data?.coins);

  console.log(cryptos);
  


  if (isFetching) return 'Loading...';

  return 
  <>
  <Row gutter={[32, 32]} className="crypto-card-container">
    {cryptos?.map((currency) => (
      <Col xs={24} sm={12} md={8} lg={6} key={currency.id}>
        <Link to={`/crypto/${currency.id}`}>
        <Card title={`${currency.rank}. ${currency.name}`} extra={<img width="30px" src={currency.iconUrl} alt={currency.name} />} hoverable className="crypto-card">
          <p>Price: ${millify(currency.price)}</p>
          <p>Market Cap: ${millify(currency.marketCap)}</p>
          <p>24h Change: {currency.change}%</p>
        </Card>
        </Link>
      </Col>
    ))}

    </Row>
  </>
}

export default Cryptocurrencies