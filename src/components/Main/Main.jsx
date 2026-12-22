import React, { useContext } from 'react';
import { Card, CardHeader, CardContent, Typography, Grid, Divider, Button } from '@mui/material';
import { Download } from '@mui/icons-material';
import { ExpenseTrackerContext } from '../../context/context';
import { exportTransactionsToCsv } from '../../utils/exportTransactionsCsv';
import useStyles from './styles';
import Form from './Form/Form';
import List from './List/List';
import InfoCard from '../InfoCard';

const Main = () => {
  const classes = useStyles();
  const { balance, transactions } = useContext(ExpenseTrackerContext);

  const handleExport = () => exportTransactionsToCsv(transactions);

  return (
    <Card className={classes.root}>
      <CardHeader title="Monefy" subheader="Track your income and expense" />
      <CardContent>
        <Typography align="center" variant="h5">Total Balance ₹{balance}</Typography>
        <InfoCard />
        <Divider className={classes.divider} />
        <Form />
      </CardContent>
      <CardContent>
        <Button
          variant="contained"
          startIcon={<Download />}
          disabled={transactions.length === 0}
          onClick={handleExport}
        >
          Export CSV
        </Button>
      </CardContent>
      <CardContent>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <List />
          </Grid>
        </Grid>
      </CardContent>
    </Card>
  );
};

export default Main; 