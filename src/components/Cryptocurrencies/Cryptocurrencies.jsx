import React,{useState,useEffect} from 'react'
import { millify } from 'millify'
import { Card, Row, Col, Input } from 'antd'
import { Link } from 'react-router-dom'


import { useGetCryptosQuery } from '../../services/cryptoApi'

const Cryptocurrencies = ({ simplified }) => {
  const count = simplified ? 10 : 100;
  const { data: CryptosList, isFetching } = useGetCryptosQuery(count);
  const [cryptos, setCryptos] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const filteredData = CryptosList?.data?.coins.filter((coin) => coin.name.toLowerCase().includes(searchTerm.toLowerCase()));
    setCryptos(filteredData);
  }, [CryptosList, searchTerm]);

  console.log(cryptos);

  if (isFetching) return 'Loading...';
  

  return (
    <>
      {!simplified && (
        <div className="search-crypto">
          <Input placeholder="Search Cryptocurrency" onChange={(e) => setSearchTerm(e.target.value)} />
        </div>
      )}
      <Row gutter={[32, 32]} className="crypto-card-container">
        {cryptos?.map((currency) => (
          <Col xs={24} sm={12} md={8} lg={6} key={currency.uuid || currency.id}>
            <Link to={`/crypto/${currency.uuid || currency.id}`}>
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

      )

}

export default Cryptocurrencies;