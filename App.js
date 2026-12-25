
import React, { useState, useEffect } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  FlatList,
  Pressable,
  ActivityIndicator,
  StyleSheet,
  StatusBar,
  Keyboard,
} from 'react-native';

import { fetchCourses } from './src/api/coursesApi';
import CourseCard from './src/components/CourseCard';

export default function App() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');

  const loadCourses = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setError('');

      const data = await fetchCourses();
      setCourses(data);
    } catch (err) {
      setError(err.message || 'Không thể kết nối API.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const normalizeText = (value) =>
    String(value || '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .trim();

  const keyword = normalizeText(search);

  const filteredCourses = courses.filter((item) => {
    return (
      normalizeText(item.title).includes(keyword) ||
      normalizeText(item.body).includes(keyword)
    );
  });

  const handleSearch = () => {
    Keyboard.dismiss();
    setSearch(searchInput);
  };

  const handleReload = () => {
    Keyboard.dismiss();
    setSearchInput('');
    setSearch('');
    loadCourses();
  };

  const renderCourse = ({ item, index }) => (
    <View style={styles.card}>
      <View style={styles.cardTop}>
        <View style={styles.numberBox}>
          <Text style={styles.numberText}>
            {String(index + 1).padStart(2, '0')}
          </Text>
        </View>

        <View style={styles.cardHeading}>
          <Text style={styles.cardLabel}>HỌC LIỆU</Text>
          <Text style={styles.cardId}>Mã bài viết: #{item.id}</Text>
        </View>
      </View>

      <Text style={styles.cardTitle}>{item.title}</Text>

      <View style={styles.line} />

      <Text style={styles.cardDescription}>{item.body}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Text style={styles.headerSmall}>ỨNG DỤNG HỌC TẬP</Text>
        <Text style={styles.heading}>TH02 - HỌC LIỆU</Text>
        <Text style={styles.subtitle}>
          Khám phá danh sách học liệu từ REST API
        </Text>
      </View>

      <View style={styles.main}>
        <View style={styles.searchSection}>
          <Text style={styles.sectionTitle}>Tìm kiếm học liệu</Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Nhập tên hoặc nội dung học liệu..."
            placeholderTextColor="#9ca3af"
            value={searchInput}
            onChangeText={setSearchInput}
            autoCorrect={false}
            returnKeyType="search"
            onSubmitEditing={handleSearch}
          />

          <Pressable
            onPress={handleSearch}
            disabled={loading}
            style={({ pressed }) => [
              styles.searchButton,
              pressed && styles.pressed,
            ]}
          >
            <Text style={styles.searchButtonText}>
              TÌM KIẾM
            </Text>
          </Pressable>

          <Pressable
            onPress={handleReload}
            disabled={loading}
            style={({ pressed }) => [
              styles.reloadButton,
              pressed && styles.pressed,
              loading && styles.disabled,
            ]}
          >
            <Text style={styles.reloadButtonText}>
              {loading ? 'ĐANG TẢI DỮ LIỆU...' : '↻  TẢI LẠI DỮ LIỆU'}
            </Text>
          </Pressable>
        </View>

        <View style={styles.listHeader}>
          <View>
            <Text style={styles.listTitle}>Danh sách học liệu</Text>
            <Text style={styles.listSubtitle}>
              {loading
                ? 'Đang cập nhật dữ liệu...'
                : `Tìm thấy ${filteredCourses.length} bài viết`}
            </Text>
          </View>
        </View>

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color="#2563eb" />
            <Text style={styles.message}>Đang tải học liệu...</Text>
          </View>
        ) : error ? (
          <View style={styles.errorBox}>
            <Text style={styles.errorTitle}>Không thể tải dữ liệu</Text>
            <Text style={styles.errorText}>{error}</Text>

            <Pressable
              style={styles.retryButton}
              onPress={loadCourses}
            >
              <Text style={styles.retryText}>THỬ LẠI</Text>
            </Pressable>
          </View>
        ) : (
          <FlatList
            data={filteredCourses}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderCourse}
            contentContainerStyle={styles.list}
            keyboardShouldPersistTaps="handled"
            ListEmptyComponent={
              <View style={styles.emptyBox}>
                <Text style={styles.emptyTitle}>
                  Không tìm thấy học liệu
                </Text>
                <Text style={styles.emptyText}>
                  Hãy thử nhập từ khóa khác.
                </Text>
              </View>
            }
          />
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          TH02 • REST API • React Native
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f6fb',
  },

  header: {
    backgroundColor: '#172554',
    paddingHorizontal: 22,
    paddingTop: 30,
    paddingBottom: 30,
  },

  headerSmall: {
    color: '#93c5fd',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 10,
  },

  heading: {
    color: '#ffffff',
    fontSize: 27,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#cbd5e1',
    fontSize: 14,
    marginTop: 8,
  },

  main: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 18,
  },

  searchSection: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 12,
  },

  searchInput: {
    height: 48,
    backgroundColor: '#f8fafc',
    borderWidth: 1,
    borderColor: '#dbe3ef',
    borderRadius: 9,
    paddingHorizontal: 13,
    fontSize: 14,
    color: '#1e293b',
    marginBottom: 12,
  },

  searchButton: {
    backgroundColor: '#2563eb',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginBottom: 10,
  },

  searchButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: 'bold',
  },

  reloadButton: {
    backgroundColor: '#eaf1ff',
    padding: 13,
    borderRadius: 9,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#bfdbfe',
  },

  reloadButtonText: {
    color: '#1d4ed8',
    fontSize: 13,
    fontWeight: 'bold',
  },

  pressed: {
    opacity: 0.7,
  },

  disabled: {
    opacity: 0.5,
  },

  listHeader: {
    marginBottom: 14,
  },

  listTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#172554',
  },

  listSubtitle: {
    fontSize: 13,
    color: '#64748b',
    marginTop: 5,
  },

  list: {
    paddingBottom: 20,
  },

  card: {
    backgroundColor: '#ffffff',
    padding: 17,
    borderRadius: 13,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },

  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },

  numberBox: {
    width: 43,
    height: 43,
    backgroundColor: '#eaf1ff',
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },

  numberText: {
    color: '#2563eb',
    fontSize: 16,
    fontWeight: 'bold',
  },

  cardHeading: {
    flex: 1,
  },

  cardLabel: {
    color: '#2563eb',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },

  cardId: {
    color: '#94a3b8',
    fontSize: 12,
    marginTop: 4,
  },

  cardTitle: {
    color: '#1e293b',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 24,
  },

  line: {
    height: 1,
    backgroundColor: '#edf0f5',
    marginVertical: 12,
  },

  cardDescription: {
    color: '#64748b',
    fontSize: 14,
    lineHeight: 22,
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  message: {
    color: '#64748b',
    marginTop: 12,
  },

  errorBox: {
    backgroundColor: '#fff',
    padding: 22,
    borderRadius: 13,
    alignItems: 'center',
  },

  errorTitle: {
    color: '#dc2626',
    fontSize: 18,
    fontWeight: 'bold',
  },

  errorText: {
    color: '#64748b',
    textAlign: 'center',
    marginTop: 10,
  },

  retryButton: {
    backgroundColor: '#dc2626',
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 9,
    marginTop: 18,
  },

  retryText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  emptyBox: {
    backgroundColor: '#ffffff',
    padding: 25,
    borderRadius: 13,
    alignItems: 'center',
  },

  emptyTitle: {
    fontSize: 16,
    color: '#334155',
    fontWeight: 'bold',
  },

  emptyText: {
    color: '#94a3b8',
    marginTop: 7,
  },

  footer: {
    padding: 12,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    backgroundColor: '#ffffff',
  },

  footerText: {
    color: '#94a3b8',
    fontSize: 12,
  },
});
