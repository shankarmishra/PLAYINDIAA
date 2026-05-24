import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, ScrollView,
  StatusBar, ActivityIndicator, Alert, TextInput, Modal,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { theme } from '../../theme/colors';
import useAuth from '../../hooks/useAuth';
import ApiService from '../../services/ApiService';

const WalletScreen = ({ navigation }: any) => {
  const { user } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [addMoneyModal, setAddMoneyModal] = useState(false);
  const [amountInput, setAmountInput] = useState('');
  const [addingMoney, setAddingMoney] = useState(false);
  const [balance, setBalance] = useState<number>(user?.walletBalance || 0);

  useEffect(() => {
    fetchWalletData();
  }, []);

  const fetchWalletData = async () => {
    try {
      setLoading(true);
      const response = await ApiService.wallet.getTransactions();
      if (response.data.success) {
        // Backend returns paginated transactions
        const txns = response.data.data || [];
        setTransactions(txns);
      }
      // Also fetch fresh balance
      const balRes = await ApiService.wallet.getBalance();
      if (balRes.data.success) {
        setBalance(balRes.data.data.balance || 0);
      }
    } catch (error) {
      console.log('Wallet fetch error:', error);
      // Fall back to auth balance
      setBalance(user?.walletBalance || 0);
    } finally {
      setLoading(false);
    }
  };

  const handleAddMoney = async () => {
    const amount = parseFloat(amountInput);
    if (!amount || amount <= 0 || amount > 100000) {
      Alert.alert('Invalid Amount', 'Please enter a valid amount between ₹1 and ₹1,00,000');
      return;
    }
    try {
      setAddingMoney(true);
      const response = await ApiService.wallet.addMoney(amount);
      if (response.data.success) {
        setBalance(prev => prev + amount);
        setAddMoneyModal(false);
        setAmountInput('');
        Alert.alert('✅ Success', `₹${amount} added to your wallet!`);
        fetchWalletData();
      }
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || 'Failed to add money');
    } finally {
      setAddingMoney(false);
    }
  };

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short' }) +
      ' • ' + d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
  };

  const walletId = user?.id ? `PW-*******${String(user.id).slice(-4)}` : 'PW-****';

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#E8F5E9" />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>PlayWallet</Text>
        <TouchableOpacity style={styles.infoButton} onPress={fetchWalletData}>
          <Ionicons name="refresh-outline" size={24} color="#1B5E20" />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Balance Card */}
        <View style={styles.balanceCardWrapper}>
          <View style={styles.balanceCard}>
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceTitle}>Available Balance</Text>
              <Ionicons name="wallet" size={24} color="rgba(255,255,255,0.8)" />
            </View>
            <Text style={styles.balanceAmount}>
              ₹{balance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
            </Text>
            <View style={styles.balanceFooter}>
              <Text style={styles.walletId}>{walletId}</Text>
            </View>
          </View>

          <View style={styles.quickActions}>
            <TouchableOpacity style={styles.actionButton} onPress={() => setAddMoneyModal(true)}>
              <View style={styles.actionIcon}>
                <Ionicons name="add" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.actionText}>Add Money</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton}>
              <View style={[styles.actionIcon, { backgroundColor: '#C8E6C9' }]}>
                <Ionicons name="send" size={22} color="#1B5E20" />
              </View>
              <Text style={styles.actionText}>Transfer</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionButton} onPress={fetchWalletData}>
              <View style={[styles.actionIcon, { backgroundColor: '#C8E6C9' }]}>
                <Ionicons name="receipt-outline" size={22} color="#1B5E20" />
              </View>
              <Text style={styles.actionText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.transactionsHeader}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>
          <Text style={styles.txnCount}>{transactions.length} records</Text>
        </View>

        {loading ? (
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#1B5E20" />
            <Text style={styles.loadingText}>Loading transactions...</Text>
          </View>
        ) : transactions.length === 0 ? (
          <View style={styles.emptyBox}>
            <Ionicons name="receipt-outline" size={48} color="#C8E6C9" />
            <Text style={styles.emptyText}>No transactions yet</Text>
            <Text style={styles.emptySubText}>Add money to get started</Text>
          </View>
        ) : (
          <View style={styles.transactionsList}>
            {transactions.map((item, index) => (
              <View
                key={item._id || item.transactionId || index}
                style={[styles.transactionItem, index === transactions.length - 1 && { borderBottomWidth: 0 }]}
              >
                <View style={styles.transactionLeft}>
                  <View style={[styles.transactionIconContainer, { backgroundColor: item.type === 'credit' ? '#F0FDF4' : '#FEF2F2' }]}>
                    <Ionicons
                      name={item.type === 'credit' ? 'arrow-down' : 'arrow-up'}
                      size={18}
                      color={item.type === 'credit' ? '#16A34A' : '#EF4444'}
                    />
                  </View>
                  <View style={styles.transactionInfo}>
                    <Text style={styles.transactionDesc} numberOfLines={1}>{item.description || item.category}</Text>
                    <Text style={styles.transactionDate}>{formatDate(item.transactionDate || item.createdAt)}</Text>
                  </View>
                </View>
                <Text style={[styles.transactionAmount, { color: item.type === 'credit' ? '#16A34A' : '#EF4444' }]}>
                  {item.type === 'credit' ? '+' : '-'} ₹{item.amount?.toLocaleString('en-IN')}
                </Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      {/* Add Money Modal */}
      <Modal visible={addMoneyModal} transparent animationType="slide" onRequestClose={() => setAddMoneyModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Add Money to Wallet</Text>
            <Text style={styles.modalSubtitle}>Enter amount to add</Text>
            <View style={styles.amountInputRow}>
              <Text style={styles.rupeeSymbol}>₹</Text>
              <TextInput
                style={styles.amountInput}
                value={amountInput}
                onChangeText={setAmountInput}
                keyboardType="numeric"
                placeholder="0"
                placeholderTextColor="#94A3B8"
                autoFocus
              />
            </View>
            <View style={styles.quickAmounts}>
              {[100, 500, 1000, 2000].map(amt => (
                <TouchableOpacity key={amt} style={styles.quickAmtBtn} onPress={() => setAmountInput(String(amt))}>
                  <Text style={styles.quickAmtText}>+{amt}</Text>
                </TouchableOpacity>
              ))}
            </View>
            <View style={styles.modalActions}>
              <TouchableOpacity style={styles.cancelBtn} onPress={() => { setAddMoneyModal(false); setAmountInput(''); }}>
                <Text style={styles.cancelBtnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addBtn} onPress={handleAddMoney} disabled={addingMoney}>
                {addingMoney ? <ActivityIndicator color="#fff" size="small" /> : <Text style={styles.addBtnText}>Add Money</Text>}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#E8F5E9' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 12, backgroundColor: '#E8F5E9' },
  backButton: { padding: 8, borderRadius: 12, backgroundColor: '#C8E6C9' },
  headerTitle: { fontSize: 20, fontWeight: '800', color: '#0F172A' },
  infoButton: { padding: 8 },
  scrollContent: { paddingBottom: 40 },
  balanceCardWrapper: { padding: 16 },
  balanceCard: { backgroundColor: '#1B5E20', borderRadius: 24, padding: 24, height: 180, justifyContent: 'space-between', elevation: 6 },
  balanceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  balanceTitle: { color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: '700' },
  balanceAmount: { color: '#FFFFFF', fontSize: 36, fontWeight: '900' },
  balanceFooter: { flexDirection: 'row', alignItems: 'center' },
  walletId: { color: 'rgba(255,255,255,0.5)', fontSize: 12, fontWeight: '600' },
  quickActions: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24, paddingHorizontal: 8 },
  actionButton: { alignItems: 'center', width: '30%' },
  actionIcon: { width: 56, height: 56, borderRadius: 16, backgroundColor: '#2E7D32', justifyContent: 'center', alignItems: 'center', marginBottom: 8, elevation: 2 },
  actionText: { fontSize: 13, fontWeight: '700', color: '#1B5E20' },
  transactionsHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, marginTop: 16, marginBottom: 12 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#1B5E20' },
  txnCount: { fontSize: 13, color: '#64748B', fontWeight: '600' },
  transactionsList: { backgroundColor: '#FFFFFF', marginHorizontal: 16, borderRadius: 24, paddingHorizontal: 16, borderWidth: 1, borderColor: '#C8E6C9' },
  transactionItem: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 16, borderBottomWidth: 1, borderBottomColor: '#F0FDF4' },
  transactionLeft: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  transactionIconContainer: { width: 44, height: 44, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginRight: 12 },
  transactionInfo: { flex: 1 },
  transactionDesc: { fontSize: 15, fontWeight: '700', color: '#0F172A', marginBottom: 2 },
  transactionDate: { fontSize: 12, color: '#64748B', fontWeight: '600' },
  transactionAmount: { fontSize: 16, fontWeight: '800' },
  loadingBox: { alignItems: 'center', paddingVertical: 40 },
  loadingText: { marginTop: 12, color: '#558B2F', fontSize: 14 },
  emptyBox: { alignItems: 'center', paddingVertical: 48 },
  emptyText: { fontSize: 16, fontWeight: '700', color: '#1B5E20', marginTop: 12 },
  emptySubText: { fontSize: 13, color: '#64748B', marginTop: 4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalBox: { backgroundColor: '#FFFFFF', borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 28 },
  modalTitle: { fontSize: 22, fontWeight: '800', color: '#0F172A', textAlign: 'center' },
  modalSubtitle: { fontSize: 14, color: '#64748B', textAlign: 'center', marginTop: 4, marginBottom: 20 },
  amountInputRow: { flexDirection: 'row', alignItems: 'center', borderBottomWidth: 2, borderBottomColor: '#1B5E20', marginBottom: 16, paddingBottom: 8 },
  rupeeSymbol: { fontSize: 32, fontWeight: '800', color: '#1B5E20', marginRight: 8 },
  amountInput: { fontSize: 40, fontWeight: '900', color: '#0F172A', flex: 1 },
  quickAmounts: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 24 },
  quickAmtBtn: { backgroundColor: '#F0FDF4', borderRadius: 12, paddingVertical: 8, paddingHorizontal: 14, borderWidth: 1, borderColor: '#C8E6C9' },
  quickAmtText: { fontSize: 14, fontWeight: '700', color: '#1B5E20' },
  modalActions: { flexDirection: 'row', gap: 12 },
  cancelBtn: { flex: 1, paddingVertical: 14, borderRadius: 14, borderWidth: 1, borderColor: '#C8E6C9', alignItems: 'center' },
  cancelBtnText: { fontSize: 15, fontWeight: '700', color: '#64748B' },
  addBtn: { flex: 2, paddingVertical: 14, borderRadius: 14, backgroundColor: '#1B5E20', alignItems: 'center' },
  addBtnText: { fontSize: 15, fontWeight: '800', color: '#FFFFFF' },
});

export default WalletScreen;