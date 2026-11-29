# Actual Budget · Bản fork giao diện mới

Đây là bản fork của [Actual Budget](https://github.com/actualbudget/actual) với giao diện hiện đại, dễ nhìn trên máy tính và điện thoại. Bản fork có trang chào mới, bố cục ngân sách theo nhóm thẻ, bảng màu sáng và tối, tiếng Việt và định dạng tiền đồng (VND).

## Chạy bản fork trên máy

Dùng phiên bản Node trong [`.nvmrc`](.nvmrc) và Yarn trong [`package.json`](package.json). Chạy các lệnh sau ở thư mục gốc của repo.

```sh
yarn install --immutable
yarn start
```

Mở [http://localhost:3001](http://localhost:3001). Trong **Settings → General**, chọn **Tiếng Việt** ở mục ngôn ngữ và **VND – Đồng Việt Nam** ở mục tiền tệ.

Dùng `yarn build:browser --skip-translations` để tạo bản production với gói tiếng Việt đi kèm trong repo.

## Chạy bản fork bằng Docker Compose

[compose.fork.yml](compose.fork.yml) build ứng dụng và máy chủ đồng bộ từ mã của fork. Thư mục `actual-data/` nằm cạnh file Compose và được gắn vào `/data` trong container. Git và Docker build đều bỏ qua thư mục này.

Trên máy đã có Docker và Compose, tải repo rồi chạy:

```sh
git clone --branch fork-ui https://github.com/shelterin2006/actual.git
cd actual
mkdir -p actual-data
docker compose -f compose.fork.yml up -d --build --wait
```

Mở [http://localhost:5006](http://localhost:5006) để thiết lập mật khẩu. Nếu đang có ngân sách dùng local ở cổng 3001, hãy xuất file ngân sách ở đó rồi nhập vào máy chủ mới. Cấu hình mặc định chỉ mở cổng trên máy chạy Docker.

Để truy cập từ thiết bị khác, cấu hình HTTPS theo [hướng dẫn của Actual](https://actualbudget.org/docs/config/https/).

Khi nâng cấp, chạy các lệnh sau trong cùng thư mục repo. Bản mới được build trước để máy chủ cũ tiếp tục chạy trong lúc chờ. Sau đó dừng máy chủ, sao lưu dữ liệu và khởi động bản mới với cùng thư mục `actual-data/`.

```sh
git pull --ff-only origin fork-ui &&
  docker compose -f compose.fork.yml build &&
  mkdir -p actual-backups &&
  docker compose -f compose.fork.yml stop &&
  tar -czf "actual-backups/actual-data-$(date +%Y%m%d-%H%M%S).tar.gz" actual-data &&
  docker compose -f compose.fork.yml up -d --no-build --wait
```

Nếu bước sao lưu lỗi, có thể chạy lại container cũ bằng `docker compose -f compose.fork.yml start` trước khi thử lại.

## Cập nhật từ upstream

Nếu checkout mới chỉ có remote `origin`, thêm upstream một lần với `git remote add upstream https://github.com/actualbudget/actual.git`.

Sau khi commit các thay đổi của bản fork, kiểm tra cây làm việc sạch rồi tạo một nhánh riêng để tích hợp. Đặt tên nhánh khác nhau cho mỗi đợt cập nhật.

```sh
git status --short
git fetch upstream
git remote set-head upstream --auto
git switch -c sync-upstream
git merge upstream/HEAD
```

Khi xử lý xung đột, rà soát tính năng mới của upstream cùng các phần tùy chỉnh của bản fork.

- Bảng màu nằm trong [nguồn theme](packages/component-library/src/themes/source/). Dùng `yarn generate:theme-reference` khi thay đổi token.
- Bố cục ngân sách nằm trong [Budget trên máy tính](packages/desktop-client/src/components/budget/) và [Budget trên điện thoại](packages/desktop-client/src/components/mobile/budget/). Các màn hình dùng lại thao tác và dữ liệu ngân sách của Actual.
- Bản dịch nằm trong [vi.json](packages/desktop-client/src/locales/vi.json). Chạy `yarn generate:i18n` sau khi cập nhật để đối chiếu các chuỗi mới với `packages/desktop-client/locale/en.json`. Danh sách đơn vị tiền tệ nằm trong [currencies.ts](packages/loot-core/src/shared/currencies.ts).

Kiểm tra nhánh tích hợp trước khi đưa thay đổi vào nhánh chính của fork. Nếu chưa có Chromium của Playwright, chạy `yarn playwright install chromium` sau bước cài dependencies.

```sh
yarn install --immutable
yarn lint
yarn typecheck
yarn test
yarn e2e
```

Để kiểm tra riêng các thao tác ngân sách trên hai bố cục, chạy `yarn playwright test budget.test.ts budget.mobile.test.ts automatic-budget-range.test.ts`.

---

<p align="center">
  <img src="/demo.png" alt="Actualbudget" />
</p>

## Getting Started

Actual is a local-first personal finance tool. It is 100% free and open-source, written in NodeJS, it has a synchronization element so that all your changes can move between devices without any heavy lifting.

If you are interested in contributing, or want to know how development works, see our [contributing](https://actualbudget.org/docs/contributing/) document we would love to have you.

Want to say thanks? Click the ⭐ at the top of the page.

## Key Links

- Actual [discord](https://discord.gg/pRYNYr4W5A) community.
- Actual [Community Documentation](https://actualbudget.org/docs)
- [Frequently asked questions](https://actualbudget.org/docs/faq)

## Installation

There are four ways to deploy Actual:

1. One-click deployment [via PikaPods](https://www.pikapods.com/pods?run=actual) (~2.00 $/month) - recommended for non-technical users
1. Managed hosting [via Fly.io](https://actualbudget.org/docs/install/fly) (~1.50 $/month)
1. Self-hosted by using [a Docker image](https://actualbudget.org/docs/install/docker)
1. Local-only apps - [downloadable Windows, Mac and Linux apps](https://actualbudget.org/download/) you can run on your device

Learn more in the [installation instructions docs](https://actualbudget.org/docs/install/).

## Ready to Start Budgeting?

Read about [Envelope budgeting](https://actualbudget.org/docs/getting-started/envelope-budgeting) to know more about the idea behind Actual Budget.

### Are you new to budgeting or want to start fresh?

Check out the community's [Starting Fresh](https://actualbudget.org/docs/getting-started/starting-fresh) guide so you can quickly get up and running!

### Are you migrating from other budgeting apps?

Check out the community's [Migration](https://actualbudget.org/docs/migration/) guide to start jumping on the Actual Budget train!

## Documentation

We have a wide range of documentation on how to use Actual, this is all available in our [Community Documentation](https://actualbudget.org/docs), this includes topics on Budgeting, Account Management, Tips & Tricks and some documentation for developers.

## Contributing

Actual is a community driven product. Learn more about [contributing to Actual](https://actualbudget.org/docs/contributing/).

### Code structure

The Actual app is split up into a few packages:

- loot-core - The core application that runs on any platform
- desktop-client - The desktop UI
- desktop-electron - The desktop app

More information on the project structure is available in our [community documentation](https://actualbudget.org/docs/contributing/project-details).

### Feature Requests

Current feature requests can be seen [here](https://github.com/actualbudget/actual/issues?q=is%3Aissue+label%3A%22needs+votes%22+sort%3Areactions-%2B1-desc).
Vote for your favorite requests by reacting :+1: to the top comment of the request.

To add new feature requests, open a new Issue of the "Feature Request" type.

### Translation

Make Actual Budget accessible to more people by helping with the [Internationalization](https://actualbudget.org/docs/contributing/i18n/) of Actual. We are using a crowd sourcing tool to manage the translations, see our [Weblate Project](https://hosted.weblate.org/projects/actualbudget/). Weblate proudly supports open-source software projects through their [Libre plan](https://weblate.org/en/hosting/#libre).

<a href="https://hosted.weblate.org/engage/actualbudget/">
<img src="https://hosted.weblate.org/widget/actualbudget/actual/287x66-grey.png" alt="Translation status" />
</a>

## Sponsors

Thanks to our wonderful sponsors who make Actual Budget possible!

<a href="https://www.netlify.com"><img src="https://www.netlify.com/v3/img/components/netlify-color-accent.svg" alt="Deploys by Netlify" /></a>
<a href="https://depot.dev"><img src="https://depot.dev/badges/built-with-depot.svg" alt="Built with Depot" /></a>
<a href="https://www.docker.com"><img src="https://www.docker.com/app/uploads/2023/05/symbol_blue-docker-logo.png" alt="Docker" height="48" /></a>
<a href="https://github.com"><img src="https://avatars.githubusercontent.com/u/9919?s=200&v=4" alt="GitHub" height="48" /></a>
<a href="https://www.anthropic.com"><img src="https://avatars.githubusercontent.com/u/76263028?s=200&v=4" alt="Anthropic" height="48" /></a>
