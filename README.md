# 🛒 Grocery App (React Native)

Ứng dụng mua sắm thực phẩm được xây dựng bằng **React Native + Expo**, mô phỏng trải nghiệm mua hàng cơ bản như tìm kiếm, lọc sản phẩm, giỏ hàng và danh sách yêu thích.

---

## 🚀 Tính năng chính

### 🔍 Tìm kiếm sản phẩm

* Tìm sản phẩm theo tên
* Kết hợp với bộ lọc (Filter)

### 🎯 Lọc sản phẩm

* Lọc theo **Category**
* Lọc theo **Brand**
* Áp dụng filter realtime vào danh sách

### 🛒 Giỏ hàng (Cart)

* Thêm sản phẩm
* Tăng / giảm số lượng
* Tính tổng tiền
* Giao diện giống app thực tế

### ❤️ Yêu thích (Favourite)

* Hiển thị danh sách sản phẩm đã thích
* Thêm tất cả vào giỏ hàng

### 🧭 Navigation

* Bottom Tab Navigation
* Stack Navigation cho từng màn hình

---

## 📱 Screens

* Splash Screen
* Onboarding
* Login / OTP / Location
* Explore (Danh sách sản phẩm)
* Filter
* Product Detail
* Cart
* Favourite
* Profile

---

## 🛠️ Công nghệ sử dụng

* React Native
* Expo
* React Navigation

  * Bottom Tabs
  * Native Stack
* TypeScript
* Vector Icons (Expo)

---

## 📂 Cấu trúc thư mục

```
src/
│
├── assets/        # hình ảnh
├── screens/       # các màn hình
│   ├── CartScreen.tsx
│   ├── Explore.tsx
│   ├── Filter.tsx
│   ├── FavoriteScreen.tsx
│   └── ...
│
├── navigation/    # cấu hình navigation
├── data/          # dữ liệu giả (products)
```

---

## ⚙️ Cài đặt & chạy project

### 1. Clone project

```bash
git clone <your-repo>
cd project
```

### 2. Cài dependencies

```bash
npm install
```

### 3. Chạy app

```bash
npx expo start
```

### 🔥 Nếu lỗi cache

```bash
npx expo start -c
```

---

## 📸 Demo UI

* Search + Filter
* Cart
* Favourite

*(Bạn có thể chèn ảnh demo ở đây)*

---

## 🧠 Ghi chú

* Dữ liệu hiện tại là **mock data (local)**
* Filter sử dụng `navigation params`
* Chưa kết nối API / backend

---

## 🚧 Hướng phát triển

* Kết nối API thật
* Authentication (JWT)
* Thanh toán (Payment)
* Lưu giỏ hàng (AsyncStorage / DB)
* Dark mode

---

## 👨‍💻 Tác giả

* Ngô Hoàng Long D18CNPM4 - MSV 23810310184

---

## 🖼️ Demo giao diện

![App UI](./src/assets/1.jpg)
![App UI](./src/assets/2.jpg)
![App UI](./src/assets/3.jpg)
![App UI](./src/assets/4.jpg)

## ⭐ License

MIT License
# 1904
# 1904
