import React from 'react';
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Pressable,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const palette = {
  bleuProfond: '#243874',
  vertSauge: '#5B9B8B',
  orangeCoquelicot: '#F26445',
  jauneAmbre: '#DDAA4E',
  marronNoisette: '#9C744B',
  fond: '#F8F5F0',
  blanc: '#FFFFFF',
  texte: '#2F2A24',
  texteDoux: '#7A6E63',
  bordure: '#E8DED2',
};

export default function CustomDrawer({
  visible,
  onClose,
  navigation,
}) {
  const goToTab = (screen) => {
    onClose();
    navigation.navigate('JournalTabs', {
      screen,
    });
  };

  const menuItems = [
    {
      label: 'Caméra',
      icon: 'camera-outline',
      screen: 'CameraTab',
      color: palette.orangeCoquelicot,
    },
    {
      label: 'Carte',
      icon: 'map-outline',
      screen: 'MapTab',
      color: palette.vertSauge,
    },
    {
      label: 'Calendrier',
      icon: 'calendar-outline',
      screen: 'CalendarTab',
      color: palette.jauneAmbre,
    },
    {
      label: 'Photos',
      icon: 'images-outline',
      screen: 'PhotosTab',
      color: palette.marronNoisette,
    },
    {
      label: 'Profil',
      icon: 'person-outline',
      screen: 'ProfileTab',
      color: palette.bleuProfond,
    },
  ];

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <Pressable style={styles.backdrop} onPress={onClose} />

        <View style={styles.drawer}>
          <View style={styles.header}>
            <View style={styles.avatarCircle}>
              <Ionicons name="menu-outline" size={30} color={palette.blanc} />
            </View>

            <Text style={styles.title}>Menu</Text>
            <Text style={styles.subtitle}>
              Accède rapidement à toutes les sections de l’application
            </Text>
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.menuList}
          >
            {menuItems.map((item) => (
              <TouchableOpacity
                key={item.screen}
                style={styles.item}
                onPress={() => goToTab(item.screen)}
              >
                <View style={[styles.iconWrap, { backgroundColor: item.color }]}>
                  <Ionicons name={item.icon} size={20} color={palette.blanc} />
                </View>

                <View style={styles.itemContent}>
                  <Text style={styles.itemText}>{item.label}</Text>
                  <Text style={styles.itemSubtext}>
                    Ouvrir la section {item.label.toLowerCase()}
                  </Text>
                </View>

                <Ionicons
                  name="chevron-forward-outline"
                  size={18}
                  color={palette.texteDoux}
                />
              </TouchableOpacity>
            ))}
          </ScrollView>

          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>Fermer</Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    flexDirection: 'row',
  },
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(36, 56, 116, 0.28)',
  },
  drawer: {
    width: 310,
    backgroundColor: palette.fond,
    paddingTop: 54,
    paddingHorizontal: 18,
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 10,
    elevation: 10,
  },
  header: {
    backgroundColor: palette.bleuProfond,
    borderRadius: 24,
    padding: 18,
    marginBottom: 18,
  },
  avatarCircle: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.16)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  title: {
    fontSize: 24,
    fontWeight: '800',
    color: palette.blanc,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 19,
    color: 'rgba(255,255,255,0.82)',
  },
  menuList: {
    paddingBottom: 16,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: palette.blanc,
    borderWidth: 1,
    borderColor: palette.bordure,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  iconWrap: {
    width: 42,
    height: 42,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemContent: {
    flex: 1,
  },
  itemText: {
    fontSize: 16,
    color: palette.texte,
    fontWeight: '800',
    marginBottom: 2,
  },
  itemSubtext: {
    fontSize: 12,
    color: palette.texteDoux,
  },
  closeButton: {
    backgroundColor: palette.orangeCoquelicot,
    paddingVertical: 14,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 6,
    marginBottom: 18,
  },
  closeButtonText: {
    color: palette.blanc,
    fontWeight: '800',
    fontSize: 15,
  },
});