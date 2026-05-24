import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity, FlatList,
  Alert, ActivityIndicator, RefreshControl,
} from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';
import { theme } from '../../theme/colors';
import Ionicons from 'react-native-vector-icons/Ionicons';
import ApiService from '../../services/ApiService';
import { API_BASE_URL } from '../../config/constants';

const TYPE_CONFIG: Record<string, { color: string; icon: string }> = {
  match: { color: '#3B82F6', icon: 'trophy-outline' },
  invite: { color: '#10B981', icon: 'person-add-outline' },
  invite_accepted: { color: '#22C55E', icon: 'checkmark-circle-outline' },
  invite_declined: { color: '#EF4444', icon: 'close-circle-outline' },
  booking: { color: '#F59E0B', icon: 'calendar-outline' },
  order: { color: '#10B981', icon: 'cart-outline' },
  tournament: { color: '#8B5CF6', icon: 'flag-outline' },
  offer: { color: '#EF4444', icon: 'pricetag-outline' },
  system: { color: '#64748B', icon: 'notifications-outline' },
};

const NotificationsScreen = () => {
  const navigation = useNavigation();
  const [notifications, setNotifications] = useState<any[]>([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [actionLoading, setActionLoading] = useState<string | null>(null);

  const fetchNotifications = useCallback(async () => {
    try {
      const response = await ApiService.notifications.getAll();
      if (response.data.success) {
        setNotifications(response.data.data || []);
      }
    } catch (error) {
      console.log('Notifications fetch error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchNotifications();
  };

  const markAsRead = async (id: string) => {
    try {
      setNotifications(prev => prev.map(n => n._id === id ? { ...n, read: true } : n));
      await ApiService.notifications.markAsRead(id);
    } catch (err) {
      console.log('Mark read error:', err);
    }
  };

  const markAllAsRead = async () => {
    try {
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      await ApiService.notifications.markAllAsRead();
    } catch (err) {
      console.log('Mark all read error:', err);
    }
  };

  const handleAcceptInvite = async (notification: any) => {
    const inviteId = notification.data?.inviteId;
    if (!inviteId) return;
    try {
      setActionLoading(notification._id);
      const response = await ApiService.post(`${API_BASE_URL}/api/invites/${inviteId}/accept`);
      if (response.data.success) {
        const { chatRoomId, game, expiresAt, partnerName, partnerId } = response.data.data;
        markAsRead(notification._id);
        Alert.alert(
          '🎉 Invite Accepted!',
          `Chat with ${partnerName} is now active for 24 hours.`,
          [
            {
              text: 'Open Chat',
              onPress: () => {
                (navigation as any).navigate('Chat', {
                  chatRoomId,
                  playerName: partnerName,
                  playerAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(partnerName || 'Player')}&background=1ED760&color=fff`,
                  game,
                  expiresAt,
                });
              },
            },
          ]
        );
        fetchNotifications();
      }
    } catch (error: any) {
      Alert.alert('Error', error?.response?.data?.message || 'Failed to accept invite');
    } finally {
      setActionLoading(null);
    }
  };

  const handleDeclineInvite = async (notification: any) => {
    const inviteId = notification.data?.inviteId;
    if (!inviteId) return;
    try {
      setActionLoading(notification._id);
      await ApiService.post(`${API_BASE_URL}/api/invites/${inviteId}/decline`);
      markAsRead(notification._id);
      fetchNotifications();
    } catch (error) {
      console.log('Decline error:', error);
    } finally {
      setActionLoading(null);
    }
  };

  const handleOpenChat = async (notification: any) => {
    const { chatRoomId, partnerName, game, expiresAt, partnerId } = notification.data || {};
    if (!chatRoomId) return;
    markAsRead(notification._id);
    (navigation as any).navigate('Chat', {
      chatRoomId,
      playerName: partnerName || 'Player',
      playerAvatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(partnerName || 'Player')}&background=1ED760&color=fff`,
      game,
      expiresAt,
    });
  };

  const notificationTypes = [
    { id: 'All', name: 'All' },
    { id: 'Unread', name: 'Unread' },
    { id: 'invite', name: 'Invites' },
    { id: 'match', name: 'Matches' },
    { id: 'booking', name: 'Bookings' },
    { id: 'order', name: 'Orders' },
  ];

  const filtered = filter === 'Unread'
    ? notifications.filter(n => !n.read)
    : filter === 'All'
      ? notifications
      : notifications.filter(n => n.type === filter);

  const getTimeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
  };

  const renderNotification = ({ item }: any) => {
    const config = TYPE_CONFIG[item.type] || TYPE_CONFIG.system;
    const isInvite = item.type === 'invite';
    const isAccepted = item.type === 'invite_accepted';
    const isActioning = actionLoading === item._id;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        style={[styles.card, !item.read && styles.unreadCard]}
        onPress={() => markAsRead(item._id)}
      >
        <View style={[styles.iconBox, { backgroundColor: `${config.color}18` }]}>
          <Ionicons name={config.icon as any} size={22} color={config.color} />
        </View>

        <View style={styles.content}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, !item.read && styles.boldText]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.timeText}>{getTimeAgo(item.createdAt)}</Text>
          </View>
          <Text style={styles.message} numberOfLines={2}>{item.message}</Text>

          {!item.read && (
            <View style={styles.unreadRow}>
              <View style={styles.unreadDot} />
              <Text style={styles.unreadLabel}>New</Text>
            </View>
          )}

          {/* Invite action buttons */}
          {isInvite && !item.read && (
            <View style={styles.actionRow}>
              <TouchableOpacity
                style={styles.acceptBtn}
                onPress={() => handleAcceptInvite(item)}
                disabled={isActioning}
              >
                {isActioning
                  ? <ActivityIndicator size="small" color="#fff" />
                  : <Text style={styles.acceptBtnText}>✓ Accept</Text>}
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.declineBtn}
                onPress={() => handleDeclineInvite(item)}
                disabled={isActioning}
              >
                <Text style={styles.declineBtnText}>✕ Decline</Text>
              </TouchableOpacity>
            </View>
          )}

          {/* Open chat for accepted invites */}
          {isAccepted && item.data?.chatRoomId && (
            <TouchableOpacity style={styles.openChatBtn} onPress={() => handleOpenChat(item)}>
              <Ionicons name="chatbubble-outline" size={16} color="#1B5E20" />
              <Text style={styles.openChatText}>Open Chat</Text>
            </TouchableOpacity>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="#0F172A" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity onPress={markAllAsRead} style={styles.markReadBtn}>
          <Text style={styles.markReadText}>Read All</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.filterBar}>
        <FlatList
          data={notificationTypes}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterPadding}
          keyExtractor={item => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity
              onPress={() => setFilter(item.id)}
              style={[styles.chip, filter === item.id && styles.activeChip]}
            >
              <Text style={[styles.chipText, filter === item.id && styles.activeChipText]}>
                {item.name}
              </Text>
            </TouchableOpacity>
          )}
        />
      </View>

      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1B5E20" />
        </View>
      ) : (
        <FlatList
          data={filtered}
          renderItem={renderNotification}
          keyExtractor={item => item._id || item.notificationId || Math.random().toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#1B5E20']} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <View style={styles.emptyIconBox}>
                <Ionicons name="notifications-off-outline" size={48} color="#CBD5E0" />
              </View>
              <Text style={styles.emptyTitle}>All caught up!</Text>
              <Text style={styles.emptyDesc}>No notifications in this category.</Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 16, paddingVertical: 14, backgroundColor: '#FFFFFF', borderBottomWidth: 1, borderBottomColor: '#F1F5F9' },
  backBtn: { padding: 8, borderRadius: 12, backgroundColor: '#F1F5F9' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: '#0F172A' },
  markReadBtn: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  markReadText: { fontSize: 14, fontWeight: '700', color: '#3B82F6' },
  filterBar: { backgroundColor: '#FFFFFF', paddingVertical: 12 },
  filterPadding: { paddingHorizontal: 16 },
  chip: { paddingHorizontal: 16, paddingVertical: 8, borderRadius: 20, backgroundColor: '#F1F5F9', marginRight: 8, borderWidth: 1, borderColor: '#F1F5F9' },
  activeChip: { backgroundColor: '#0F172A', borderColor: '#0F172A' },
  chipText: { fontSize: 13, fontWeight: '700', color: '#64748B' },
  activeChipText: { color: '#FFFFFF' },
  listContent: { padding: 16, paddingBottom: 40 },
  card: { flexDirection: 'row', backgroundColor: '#FFFFFF', padding: 16, borderRadius: 20, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9' },
  unreadCard: { backgroundColor: '#F8FAFC', borderColor: '#E2E8F0', elevation: 2 },
  iconBox: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 16 },
  content: { flex: 1 },
  titleRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 4 },
  title: { fontSize: 15, fontWeight: '700', color: '#1E293B', flex: 1, marginRight: 8 },
  boldText: { fontWeight: '800', color: '#0F172A' },
  timeText: { fontSize: 12, color: '#94A3B8', fontWeight: '600' },
  message: { fontSize: 13, color: '#64748B', lineHeight: 18, fontWeight: '500' },
  unreadRow: { flexDirection: 'row', alignItems: 'center', marginTop: 8 },
  unreadDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#EF4444', marginRight: 6 },
  unreadLabel: { fontSize: 11, fontWeight: '800', color: '#EF4444', textTransform: 'uppercase' },
  actionRow: { flexDirection: 'row', marginTop: 10, gap: 8 },
  acceptBtn: { flex: 1, backgroundColor: '#1B5E20', paddingVertical: 8, borderRadius: 10, alignItems: 'center' },
  acceptBtnText: { color: '#fff', fontWeight: '800', fontSize: 13 },
  declineBtn: { flex: 1, backgroundColor: '#FEF2F2', paddingVertical: 8, borderRadius: 10, alignItems: 'center', borderWidth: 1, borderColor: '#FECACA' },
  declineBtnText: { color: '#EF4444', fontWeight: '800', fontSize: 13 },
  openChatBtn: { flexDirection: 'row', alignItems: 'center', marginTop: 10, backgroundColor: '#F0FDF4', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 10, alignSelf: 'flex-start', gap: 6 },
  openChatText: { color: '#1B5E20', fontWeight: '800', fontSize: 13 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingTop: 80 },
  emptyIconBox: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#F1F5F9', justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
  emptyTitle: { fontSize: 18, fontWeight: '800', color: '#1E293B', marginBottom: 8 },
  emptyDesc: { fontSize: 14, color: '#94A3B8', textAlign: 'center', paddingHorizontal: 40, lineHeight: 20 },
  loadingContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});

export default NotificationsScreen;