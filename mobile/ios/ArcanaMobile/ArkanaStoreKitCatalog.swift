import Foundation
import StoreKit

@objc(ArkanaStoreKitCatalogBridge)
class ArkanaStoreKitCatalogBridge: NSObject {

  @objc(fetchSubscriptionProducts:completion:)
  static func fetchSubscriptionProducts(
    _ productIds: [String],
    completion: @escaping ([[String: Any]]?, NSError?) -> Void
  ) {
    Task {
      do {
        let ids = Set(productIds)
        let products = try await Product.products(for: ids)
        var rows: [[String: Any]] = []

        for product in products {
          guard product.subscription != nil else {
            continue
          }

          var currency = ""
          if #available(iOS 16.0, *) {
            // Xcode 16+ / iOS 18 SDK: currencyCode уже String (не Currency.identifier).
            currency = product.priceFormatStyle.currencyCode
          }

          rows.append([
            "id": product.id,
            "displayPrice": product.displayPrice,
            "price": NSDecimalNumber(decimal: product.price).doubleValue,
            "currency": currency,
            "type": "subs",
            "platform": "ios",
            "title": product.displayName,
            "description": product.description,
          ])
        }

        completion(rows, nil)
      } catch {
        let nsError = error as NSError
        completion(nil, nsError)
      }
    }
  }
}