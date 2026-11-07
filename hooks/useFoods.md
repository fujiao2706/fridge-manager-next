useFoods関数
foods(fetchした食材データ),isLoading(fetch処理の進行状況),fetchFoods(食材データをfetchして状態の更新をする関数)をまとめて返している。

http通信が失敗した場合はAPIを叩いているtryn内のif(!res.ok)で捌くべき。
それ以外の例外についてはcatchで捌く

useEffectはフックスが使われるコンポーネントで呼ばれた際に実行される。
